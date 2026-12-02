---
name: aidlc-agent-config
description: Crear y configurar agentes de Kiro para un equipo AI-DLC (prompt, herramientas permitidas, autoaprobadas, recursos y hooks) con mínimo privilegio. Usar al definir o revisar el equipo de agentes de un proyecto.
---

# AI-DLC: configuración de agentes en Kiro

Cada agente es un archivo JSON en `.kiro/agents/<rol>.json`. Verificar los nombres de campos contra la documentación de Kiro vigente antes de crear los archivos.

## Componentes
- **prompt:** rol y reglas del agente.
- **tools:** herramientas que puede usar.
- **allowedTools:** herramientas autoaprobadas, sin pedir permiso. Solo lectura por defecto.
- **resources:** contexto y estándares (`PROJECT_CONTEXT.md`, steering del equipo).
- **hooks:** acciones automáticas, por ejemplo `git status` al iniciar.

## Procedimiento
1. Preguntar a la persona qué 2 o 3 roles necesita su equipo. No crear los 7 por defecto.
2. Para cada rol, definir tres listas y confirmarlas con la persona:
   - Qué **puede** hacer.
   - Qué **no debe** hacer.
   - Qué **requiere aprobación humana**.
3. Aplicar mínimo privilegio: `allowedTools` solo con lectura (leer archivos, `git status`, `git diff`). Escritura, shell y despliegue quedan fuera para que pidan permiso.
4. Escribir el archivo del agente.
5. Probar con una tarea pequeña y confirmar que el agente respeta sus límites y cierra con el bloque "Siguiente paso".

## Plantilla
```json
{
  "name": "architect",
  "description": "Diseña la solución y documenta decisiones. No escribe código de producción.",
  "prompt": "Eres el Architect. Lee PROJECT_CONTEXT.md y docs/spec.md. Produce docs/design.md y ADRs. No implementes. Cierra con: Siguiente paso (rol, entregables, aprobación humana pendiente, riesgos).",
  "tools": ["fs_read", "fs_write"],
  "allowedTools": ["fs_read"],
  "resources": [
    "file://PROJECT_CONTEXT.md",
    "file://.kiro/steering/**/*.md"
  ],
  "hooks": {
    "agentSpawn": [{ "command": "git status --short" }]
  }
}
```

## Matriz sugerida
| Rol | tools | allowedTools (sin permiso) | Siempre pide aprobación |
| --- | --- | --- | --- |
| Lead | lectura | lectura | Asignar trabajo que cambie el alcance |
| Product | lectura, escritura de docs | lectura | Cambios de alcance |
| Architect | lectura, escritura de docs | lectura | Decisiones con impacto en costo o seguridad |
| Fullstack | lectura, escritura, shell | lectura | Shell, instalar dependencias |
| Tester | lectura, shell de pruebas | lectura | Cambiar código de producción |
| Security | lectura | lectura | Cualquier cambio de permisos (IAM) |
| DevOps | lectura, shell, AWS | lectura | Todo despliegue y cambio de infraestructura |

## Reglas
- Nunca poner secretos en prompts, recursos ni hooks.
- Un agente que maneja identidad o credenciales (ej. reseteo de contraseñas) no ejecuta acciones sin validación de identidad y aprobación humana.
- Ver el flujo entre roles en `aidlc-construction`.
