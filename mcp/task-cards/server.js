import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { randomUUID } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, 'data', 'tasks.json');

const STATUSES = ['todo', 'in_progress', 'done'];
const PRIORITIES = ['low', 'medium', 'high'];

// Serializa las escrituras para evitar condiciones de carrera entre llamadas.
let queue = Promise.resolve();
function withLock(fn) {
  const run = queue.then(fn, fn);
  queue = run.catch(() => {});
  return run;
}

async function readCards() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

async function writeCards(cards) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  const tmp = `${DATA_FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(cards, null, 2), 'utf8');
  await fs.rename(tmp, DATA_FILE);
}

const ok = (data) => ({
  content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
});
const fail = (message) => ({
  isError: true,
  content: [{ type: 'text', text: message }],
});

const server = new McpServer({ name: 'task-cards', version: '1.0.0' });

server.registerTool(
  'create_card',
  {
    description: 'Crea una tarjeta de tarea nueva.',
    inputSchema: {
      title: z.string().trim().min(1).max(200).describe('Título de la tarea'),
      description: z.string().max(2000).optional().describe('Detalle opcional'),
      status: z.enum(STATUSES).optional().describe('Estado inicial (por defecto todo)'),
      priority: z.enum(PRIORITIES).optional().describe('Prioridad (por defecto medium)'),
      tags: z.array(z.string().trim().min(1).max(50)).max(20).optional(),
    },
  },
  ({ title, description, status, priority, tags }) =>
    withLock(async () => {
      const cards = await readCards();
      const now = new Date().toISOString();
      const card = {
        id: randomUUID(),
        title,
        description: description ?? '',
        status: status ?? 'todo',
        priority: priority ?? 'medium',
        tags: tags ?? [],
        createdAt: now,
        updatedAt: now,
      };
      cards.push(card);
      await writeCards(cards);
      return ok(card);
    })
);

server.registerTool(
  'list_cards',
  {
    description: 'Lista las tarjetas, con filtros opcionales por estado, prioridad o etiqueta.',
    inputSchema: {
      status: z.enum(STATUSES).optional(),
      priority: z.enum(PRIORITIES).optional(),
      tag: z.string().optional(),
    },
  },
  async ({ status, priority, tag }) => {
    const cards = await readCards();
    return ok(
      cards.filter(
        (c) =>
          (!status || c.status === status) &&
          (!priority || c.priority === priority) &&
          (!tag || c.tags.includes(tag))
      )
    );
  }
);

server.registerTool(
  'get_card',
  {
    description: 'Obtiene una tarjeta por su id.',
    inputSchema: { id: z.string().min(1) },
  },
  async ({ id }) => {
    const card = (await readCards()).find((c) => c.id === id);
    return card ? ok(card) : fail(`No existe la tarjeta con id ${id}`);
  }
);

server.registerTool(
  'update_card',
  {
    description: 'Actualiza campos de una tarjeta. Solo se modifican los campos enviados.',
    inputSchema: {
      id: z.string().min(1),
      title: z.string().trim().min(1).max(200).optional(),
      description: z.string().max(2000).optional(),
      status: z.enum(STATUSES).optional(),
      priority: z.enum(PRIORITIES).optional(),
      tags: z.array(z.string().trim().min(1).max(50)).max(20).optional(),
    },
  },
  ({ id, ...changes }) =>
    withLock(async () => {
      const cards = await readCards();
      const idx = cards.findIndex((c) => c.id === id);
      if (idx === -1) return fail(`No existe la tarjeta con id ${id}`);
      const defined = Object.fromEntries(
        Object.entries(changes).filter(([, v]) => v !== undefined)
      );
      cards[idx] = { ...cards[idx], ...defined, updatedAt: new Date().toISOString() };
      await writeCards(cards);
      return ok(cards[idx]);
    })
);

server.registerTool(
  'delete_card',
  {
    description: 'Borra una tarjeta por su id.',
    inputSchema: { id: z.string().min(1) },
  },
  ({ id }) =>
    withLock(async () => {
      const cards = await readCards();
      const idx = cards.findIndex((c) => c.id === id);
      if (idx === -1) return fail(`No existe la tarjeta con id ${id}`);
      const [removed] = cards.splice(idx, 1);
      await writeCards(cards);
      return ok({ deleted: removed });
    })
);

// IMPORTANTE: stdout es el canal MCP; los logs deben ir a stderr.
await server.connect(new StdioServerTransport());
console.error('task-cards MCP listo');
