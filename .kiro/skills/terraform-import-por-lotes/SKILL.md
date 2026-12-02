---
name: terraform-import-por-lotes
description: Lleva infraestructura AWS existente a Terraform de forma gradual, por lotes pequeños, validando con plan y detectando drift. Usar al importar recursos existentes, al revisar drift o al planear la migración a infraestructura como código.
---

# Importación gradual a Terraform

## Reglas
- Un lote a la vez (un dominio: red, IAM, un grupo de buckets...). Máximo ~10 recursos por lote.
- Nunca ejecutar `terraform apply` sin aprobación explícita. Un lote importado correctamente debe dar `plan` sin cambios.
- Estado remoto (S3 + bloqueo), nunca estado local compartido. No commitear `*.tfstate` ni `*.tfvars` con secretos.
- Seguir el steering `terraform-aws`.

## Procedimiento
1. **Inventario** (solo lectura): listar recursos de la cuenta/región y agruparlos por dominio y dependencias. Guardar en `terraform/INVENTARIO.md` con estado: pendiente / en curso / importado / descartado.
2. **Elegir el lote**: empezar por recursos sin dependientes (buckets, SGs aislados), dejar red y IAM base para después de tener práctica.
3. **Escribir el código**: un archivo `.tf` por lote usando bloques `import { to = ... id = ... }` (Terraform ≥1.5), o `terraform plan -generate-config-out=generated.tf` y limpiar el resultado.
4. **Validar**: `terraform fmt`, `terraform validate`, `terraform plan`. Objetivo: 0 cambios. Si hay diferencias, ajustar el código (no el recurso) hasta que coincida.
5. **Registrar**: actualizar el inventario con lo que funcionó, lo que no y por qué.
6. **Drift recurrente**: `terraform plan -detailed-exitcode` (salida 2 = drift). Reportar qué recurso, qué atributo y quién lo cambió (CloudTrail `lookup-events`), y proponer: corregir en código o revertir en consola.

## Formato del reporte por lote
Recursos importados | Resultado del plan | Diferencias encontradas | Decisión (código vs. recurso) | Riesgos.
