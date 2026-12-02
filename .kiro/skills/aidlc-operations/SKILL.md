---
name: aidlc-operations
description: Fase Operations de AI-DLC. Usar al preparar un despliegue o después de desplegar, para definir monitoreo, seguridad, costo y mejora continua. El despliegue es el inicio de la operación.
---

# AI-DLC: Operations

El despliegue es el inicio de la operación, no el final del proyecto. Lo ejecuta el rol DevOps con revisión previa de Security y aprobación humana.

## Lista de verificación previa al despliegue
- [ ] Pruebas del Tester en verde y criterios de aceptación de `PROJECT_CONTEXT.md` cubiertos.
- [ ] Informe de Security: sin secretos en código, permisos IAM mínimos, dependencias revisadas.
- [ ] Plan de reversión definido.
- [ ] Aprobación humana registrada para el despliegue.

## Monitoreo
- Métricas y alarmas de disponibilidad, errores y latencia.
- Logs sin datos sensibles (credenciales, tokens, datos personales).
- Auditoría de acciones sensibles (ej. reseteos de acceso: quién, cuándo, quién aprobó).

## Seguridad y costo
- Revisar periódicamente permisos, secretos y hallazgos de seguridad.
- Definir presupuesto y alerta de costo; revisar desviaciones.

## Mejora continua
1. Recolectar incidentes, alertas y métricas.
2. Convertir hallazgos en nuevos requisitos y actualizar `PROJECT_CONTEXT.md`.
3. Volver a Inception para cambios de alcance.

## Reglas
- Desplegar, cambiar infraestructura y modificar permisos siempre requieren aprobación humana.
- Cerrar con el bloque "Siguiente paso" definido en `aidlc-construction`.
