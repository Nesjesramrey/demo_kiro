# Engineering Practices Policy (PrimeMX)

Fuente: Buenas prácticas de desarrollo, Dev & SecOps, noviembre 2026. Las reglas MUST se verifican en revisión.

## Especificación
- MUST: spec funcional con requerimientos medibles antes de construir.
- MUST: dueño funcional y responsable de UAT designados.
- MUST: alcance por fases; lo pospuesto queda documentado.
- SHOULD: decisiones fechadas y registradas.

## Arquitectura
- MUST: serverless / servicios administrados AWS salvo justificación escrita.
- MUST: un servidor MCP por dominio de negocio.
- MUST: tope de costo operativo declarado en el diseño.

## Seguridad
- MUST: cero secretos en código (Secrets Manager).
- MUST: mínimo privilegio con grupos de Entra ID.
- MUST: trazabilidad a controles ISO 27001:2022.
- MUST: PII aislada y fuera de logs.

## Datos
- MUST: llaves `attuid` / `clave_unica`; esquema `portal`; prefijos `c_` / `t_`.
- MUST: ledger inmutable para movimientos financieros.
- MUST: versiones de documentos sin sobrescritura.

## Brechas a cerrar (requisitos para todo proyecto nuevo)
- MUST: pruebas automatizadas unitarias y de integración.
- MUST: CI/CD formal dev → main → prod (p. ej. CodePipeline + CodeBuild).
- MUST: infraestructura como código (CDK, Terraform o SAM).
- MUST: observabilidad estandarizada (logs, métricas, alertas).
- MUST: PRs con aprobación obligatoria en CodeCommit y escaneo de dependencias (SAST).

## Entregables
- MUST: DDL completo y documentación por modelo de datos.
- SHOULD: diagramas de arquitectura y secuencia.
