# Guía de extensibilidad de Kiro

Cómo construir **steering**, **políticas**, **skills**, **agentes** y **hooks** en este proyecto.

## Mapa de carpetas

```
.kiro/
├── steering/   # Contexto e instrucciones para el agente (.md)
├── policies/   # Reglas de calidad/equipo (convención del proyecto, .md)
├── skills/     # Capacidades reutilizables (<nombre>/SKILL.md)
├── agents/     # Agentes personalizados (.json)
├── hooks/      # Automatizaciones por evento (.json)
├── specs/      # Requisitos, diseño y tareas
└── config.json
```

| Elemento | Para qué sirve | Cuándo se aplica |
|----------|----------------|------------------|
| Steering | Contexto, estándares, comandos del proyecto | Siempre, por archivo, manual o automático |
| Policy | Reglas obligatorias de calidad | Cuando se referencia desde steering o se pide |
| Skill | Procedimiento especializado reutilizable | Cuando la petición coincide con su descripción |
| Agente | Rol con prompt y herramientas propias | Cuando se selecciona o se delega |
| Hook | Acción automática ante un evento | Al ocurrir el evento (guardar, crear, prompt, etc.) |

---

## 1. Steering

Archivos en `.kiro/steering/*.md`. Se incluyen en el contexto según el front-matter.

### Modos de inclusión

```markdown
---
inclusion: always
---
```
Siempre incluido (comportamiento por defecto si no hay front-matter).

```markdown
---
inclusion: fileMatch
fileMatchPattern: "src/components/**/*.tsx"
---
```
Se carga cuando un archivo que coincide entra al contexto.

```markdown
---
inclusion: manual
---
```
Solo cuando el usuario lo invoca con `#` en el chat.

```markdown
---
inclusion: auto
name: react-components
description: Guías para crear componentes React. Usar al crear o modificar componentes.
---
```
Se activa cuando la petición coincide con la descripción.

### Referenciar otros archivos

```markdown
#[[file:docs/api/openapi.yaml]]
```

### Plantilla

```markdown
---
inclusion: auto
name: nombre-corto
description: Qué cubre y cuándo usarlo.
---

# Título

## Contexto
## Reglas
## Comandos
```

### Buenas prácticas
- Un tema por archivo, breve y accionable.
- Descripciones específicas en `auto`, para que se active solo cuando corresponde.
- No guardes secretos ni credenciales.

---

## 2. Políticas

Las políticas no son un tipo nativo de Kiro. Son una **convención**: archivos `.md` en `.kiro/policies/` con reglas obligatorias (ejemplo: `code-quality.md`). Para que el agente las respete, referénciales desde un steering:

```markdown
---
inclusion: always
---

Aplica siempre la política de calidad:
#[[file:.kiro/policies/code-quality.md]]
```

### Estructura recomendada

```markdown
# Nombre de la política

## Alcance
## Reglas (verificables, en imperativo)
## Excepciones
## Cómo se verifica (lint, test, revisión)
```

Escribe reglas que se puedan comprobar ("sin `any`", "contraste 4.5:1"), no deseos vagos.

---

## 3. Skills

Cada skill es una carpeta con un `SKILL.md`:

```
.kiro/skills/
└── crear-componente/
    ├── SKILL.md
    └── plantillas/        # opcional
```

```markdown
---
name: crear-componente
description: Crea componentes React con CSS Modules y tests. Usar cuando se pida un componente nuevo.
---

# Crear componente

## Pasos
1. Crear `Componente.tsx` y `Componente.module.css`.
2. Usar tokens de `tokens.css`.
3. Añadir `Componente.test.tsx`.

## Checklist
- [ ] Accesible por teclado
- [ ] Sin colores hardcodeados
```

### Buenas prácticas
- La `description` decide si se activa: incluye el qué y el cuándo.
- Pasos concretos y checklist final.
- Mantén lo detallado en archivos auxiliares y enlázalos.

---

## 4. Agentes

Agentes personalizados en `.kiro/agents/<nombre>.json`. Cada uno define rol, instrucciones y herramientas.

```json
{
  "name": "revisor-accesibilidad",
  "description": "Revisa componentes contra WCAG 2.1 AA",
  "prompt": "Eres un revisor de accesibilidad. Revisa los cambios y reporta incumplimientos con archivo y línea. No modifiques código.",
  "tools": ["read", "grep"],
  "resources": [
    "file://.kiro/policies/code-quality.md",
    "file://.kiro/steering/**/*.md"
  ]
}
```

> El esquema exacto (campos como `tools`, `resources`, `mcpServers`) puede variar según la versión de Kiro. Verifica con la documentación oficial de tu versión antes de ampliar.

### Buenas prácticas
- Un rol por agente, con límites claros.
- Da solo las herramientas necesarias (mínimo privilegio).
- Un revisor de solo lectura no necesita escritura.

---

## 5. Hooks

Archivos JSON en `.kiro/hooks/<id>.json`. Ejecutan una acción cuando ocurre un evento.

### Esquema

```json
{
  "version": "v1",
  "hooks": [
    {
      "name": "Nombre legible",
      "trigger": "PostFileSave",
      "matcher": "\\.(ts|tsx)$",
      "action": { "type": "command", "command": "npm run lint" }
    }
  ]
}
```

### Triggers

| Trigger | Se dispara |
|---------|-----------|
| `UserPromptSubmit` | Al enviar un mensaje |
| `Stop` | Al terminar una ejecución del agente |
| `PreToolUse` / `PostToolUse` | Antes/después de usar una herramienta |
| `PreTaskExec` / `PostTaskExec` | Antes/después de una tarea de spec |
| `PostFileSave` / `PostFileCreate` / `PostFileDelete` | Al guardar/crear/borrar archivo |
| `SessionStart` | Al iniciar sesión |

### Matcher (opcional, regex)
- `PreToolUse` / `PostToolUse`: contra el nombre de la herramienta.
- `PostFile*`: contra la ruta del archivo.
- Otros triggers: se ignora.

### Tipos de acción
- `command`: ejecuta un comando de shell; recibe JSON por stdin.
- `agent`: añade un prompt estático al contexto.

### Códigos de salida (`command`)
- `0`: éxito (stdout se reenvía en `SessionStart`, `UserPromptSubmit`, `PreToolUse`).
- `2`: bloquea la acción (`PreToolUse`, `UserPromptSubmit`, `PreTaskExec`); stderr se reenvía.
- Otro: falla en silencio, sin bloquear.

### Ejemplos para este proyecto

**Lint al guardar**
```json
{
  "version": "v1",
  "hooks": [{
    "name": "Lint al guardar",
    "trigger": "PostFileSave",
    "matcher": "\\.(ts|tsx)$",
    "action": { "type": "command", "command": "npm run build" }
  }]
}
```

**Tests tras completar una tarea**
```json
{
  "version": "v1",
  "hooks": [{
    "name": "Tests tras tarea",
    "trigger": "PostTaskExec",
    "action": { "type": "command", "command": "npm run test" }
  }]
}
```

**Revisar escrituras con el estándar de calidad**
```json
{
  "version": "v1",
  "hooks": [{
    "name": "Revisar escrituras",
    "trigger": "PreToolUse",
    "matcher": "fs_write|str_replace|fs_append",
    "action": {
      "type": "agent",
      "prompt": "Verifica que el cambio cumple .kiro/policies/code-quality.md"
    }
  }]
}
```

**Pedir confirmación antes de una herramienta** (`PreToolUse`, salida con exit 0):
```json
{"hookSpecificOutput":{"permissionDecision":"ask","permissionDecisionReason":"Cambio sensible"}}
```

### Buenas prácticas
- Comandos rápidos e idempotentes; un hook lento molesta en cada guardado.
- Matchers estrechos para evitar disparos innecesarios.
- Evita ciclos: un hook `PreToolUse` que pide la misma herramienta se repite sin fin.
- Usa exit `2` solo para bloqueos reales.
- En Windows, usa sintaxis PowerShell (`;` en lugar de `&&`).

---

## Cómo se combinan

1. **Steering** da contexto y enlaza las **políticas**.
2. **Skills** definen procedimientos repetibles.
3. **Agentes** encapsulan roles que usan steering, políticas y skills.
4. **Hooks** automatizan y hacen cumplir lo anterior (lint, tests, revisiones).

## Checklist de creación

- [ ] ¿Es contexto general? → Steering
- [ ] ¿Es regla obligatoria y verificable? → Política enlazada desde steering
- [ ] ¿Es un procedimiento reutilizable? → Skill
- [ ] ¿Necesita rol y herramientas propias? → Agente
- [ ] ¿Debe ocurrir solo ante un evento? → Hook
