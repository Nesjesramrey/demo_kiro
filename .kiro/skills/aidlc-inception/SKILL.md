---
name: aidlc-inception
description: Fase Inception de AI-DLC. Usar al iniciar un proyecto, feature o idea ambigua, o cuando falte PROJECT_CONTEXT.md. Aplica Working Backwards con 5 preguntas y genera PROJECT_CONTEXT.md, que todos los agentes leen.
---

# AI-DLC: Inception (Working Backwards)

Objetivo: pasar de una idea ambigua a un contexto claro y compartido antes de escribir código. Las personas toman las decisiones importantes; la IA propone, ordena y pregunta.

## Cuándo usarla
- Idea nueva, feature nueva o cambio con requisitos poco claros.
- No existe `PROJECT_CONTEXT.md` en la raíz, o está desactualizado.

## Procedimiento
1. Buscar `PROJECT_CONTEXT.md`. Si existe, leerlo y solo preguntar lo que falte.
2. Hacer las 5 preguntas de Working Backwards. Preguntar en bloque, no una por una, y proponer una respuesta tentativa cuando se pueda inferir del repo.
   1. ¿Quién es el usuario?
   2. ¿Qué problema tiene?
   3. ¿Qué regulaciones o reglas aplican?
   4. ¿Cuál es el beneficio esperado?
   5. ¿Qué restricciones hay (tiempo, presupuesto, integraciones)?
3. Derivar de las respuestas: requisitos, riesgos de seguridad y criterios de aceptación verificables.
4. Escribir `PROJECT_CONTEXT.md` con la plantilla de abajo.
5. Pedir confirmación humana del contexto antes de pasar a Construction. No asumir aprobación.

## Plantilla de PROJECT_CONTEXT.md
```markdown
# PROJECT_CONTEXT

## Objetivo
## Usuarios
## Problema
## Regulaciones y reglas aplicables
## Beneficio esperado
## Restricciones (tiempo, presupuesto, integraciones)
## Requisitos
## Seguridad (datos sensibles, identidad, permisos)
## Criterios de aceptación
## Fuera de alcance
## Supuestos y preguntas abiertas
## Decisiones humanas registradas (fecha, quién, qué)
```

## Ejemplo: reseteo de contraseñas (VPN + ITM)
- ¿Quién pide el reseteo? ¿Empleado, mesa de ayuda, un tercero?
- ¿Qué validaciones de identidad se exigen antes de resetear?
- ¿Qué reglas de seguridad aplican (política de contraseñas, registro de auditoría, MFA)?
- Límite: el agente no resetea accesos sin validar la identidad del usuario ni sin aprobación humana. Registrar este límite en la sección Seguridad.

## Reglas
- No inventar respuestas a las 5 preguntas; marcarlas como supuesto si no las confirmó una persona.
- El objetivo no es generar código más rápido, es construir lo correcto con calidad y seguridad.
- Terminar indicando el siguiente paso: `Product` (skill `aidlc-construction`).
