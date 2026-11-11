# Trace ISO 27001 Controls

Documenta a qué controles ISO 27001:2022 responde un desarrollo.

## Inputs
- **feature**: nombre del desarrollo o cambio
- **areas**: autenticación, secretos, datos personales, logs, acceso, etc.

## Steps
1. Listar los puntos de seguridad del cambio (autenticación, secretos, PII, permisos, registros).
2. Mapear cada punto a un control (ej. A.5.17 información de autenticación, A.8.5 autenticación segura).
3. Agregar a la spec o al PR una tabla: `Control | Requisito | Evidencia (archivo/recurso)`.
4. Marcar como pendiente cualquier control sin evidencia.

## Validation
- Ningún punto de seguridad queda sin control asociado.
- Las referencias a evidencia apuntan a archivos o recursos reales.
