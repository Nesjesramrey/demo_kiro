---
inclusion: auto
name: primemx-arquitectura
description: Principios de arquitectura PrimeMX (serverless AWS, un MCP por dominio, BFF, SSO Portal Prime, tope de costo). Usar al diseñar o proponer arquitectura, servicios AWS o integraciones.
---

# Arquitectura PrimeMX

Fuente: Buenas prácticas de desarrollo, Dev & SecOps, noviembre 2026.

- Serverless y servicios administrados de AWS por defecto (Lambda, Function URL / API Gateway).
- Un servidor MCP por dominio de negocio. No mezclar dominios (Legal separado de Ventas).
- Patrón BFF / orquestador entre la interfaz y los sistemas externos.
- Portal Prime es la autoridad de identidad (SSO por API de validación de token).
- Reutilizar patrones probados (OAuth 2.0 con Entra ID de `primemx-mcp-server`) en lugar de reinventar.
- Definir el tope de costo operativo desde el diseño (referencia: menor a US$150/mes).
- Todo diseño debe incluir IaC (CDK, Terraform o SAM), observabilidad (logs, métricas, alertas) y pipeline CI/CD dev → main → prod.
- Alcance por fases: lo no crítico se pospone de forma explícita y documentada.
- Registrar decisiones con fecha.
