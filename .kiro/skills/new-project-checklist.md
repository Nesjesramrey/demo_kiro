# New Project Checklist

Prepara un proyecto nuevo cumpliendo las prácticas PrimeMX, incluyendo las brechas a cerrar.

## Inputs
- **name**: nombre del proyecto
- **domain**: dominio de negocio (un solo dominio por servidor MCP)
- **costCapUsd**: tope mensual de costo operativo

## Steps
1. Crear spec con requerimientos medibles, dueño funcional y responsable de UAT.
2. Declarar alcance por fases y lo pospuesto.
3. Proponer arquitectura serverless y registrar la decisión con fecha.
4. Crear repo en CodeCommit con ramas `dev`, `main`, `prod` y regla de aprobación de PRs.
5. Definir IaC (CDK, Terraform o SAM).
6. Definir pipeline CI/CD dev → main → prod con pruebas y escaneo de dependencias.
7. Definir observabilidad: logs, métricas y alertas.
8. Mover credenciales a Secrets Manager; ejecutar `trace-iso27001`.
9. Agregar `CLAUDE.md` y `CLAUDE-resumen.md` con el contexto de negocio.

## Validation
- Cada paso tiene evidencia (archivo, recurso o enlace).
- `costCapUsd` aparece en el diseño.
