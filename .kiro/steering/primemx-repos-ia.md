---
inclusion: auto
name: primemx-repos-ia
description: Repositorios CodeCommit, ramas dev/main/prod, contexto de negocio versionado y uso de IA (MCP, modelos escalonados, Bedrock). Usar al trabajar con ramas, PRs, CLAUDE.md o funciones de IA.
---

# Repositorios y contexto

- Repos en AWS CodeCommit con acceso por IAM; ramas `dev`, `main` y `prod`.
- Los cambios entran por pull request con aprobación obligatoria; nada directo a `main` ni `prod`.
- Versionar el contexto de negocio junto al código (`CLAUDE.md`, `CLAUDE-resumen.md`).
- Reglas de negocio en una sola fuente de verdad.

# IA aplicada

- Exponer datos con MCP + skill, no con extracciones manuales.
- Modelo escalonado por costo: Haiku por defecto, escalar a Sonnet por baja confianza.
- AWS Bedrock como respaldo, solo para usuarios autorizados.
- Evaluar la seguridad de un conector antes de habilitarlo.

# Documentación

- Diagramas de arquitectura y secuencia para RFPs e integraciones.
- Bloqueos con terceros documentados con evidencia técnica.
