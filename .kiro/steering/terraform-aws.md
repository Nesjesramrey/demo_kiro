# Steering base: Terraform y operación segura en AWS

## Operación (aplica a todo agente)
- Solo proponer cambios en AWS. Ejecutar únicamente comandos de lectura (`describe`, `list`, `get`). Aplicar cambios requiere aprobación humana explícita.
- Credenciales por SSO (`--profile`). Nunca claves, tokens ni contraseñas en código, logs, reportes o commits.
- Secretos en AWS Secrets Manager; en el código solo referencias (ARN o nombre).
- Confirmar cuenta y región con `aws sts get-caller-identity` antes de cualquier operación.
- Si el objetivo real (cuenta, región, rama) difiere de lo pedido, detenerse y preguntar.

## Terraform
- Versión de Terraform y providers fijadas (`required_version`, `required_providers`).
- Estado remoto en S3 con bloqueo y cifrado.
- Estructura: `modules/` para componentes reutilizables, `envs/<ambiente>/` para instancias.
- Nombres: `snake_case` en recursos; recursos AWS con prefijo `<proyecto>-<ambiente>-`.
- Etiquetas obligatorias: `Project`, `Environment`, `Owner`, `ManagedBy = "terraform"`.
- S3: Block Public Access activo y cifrado por defecto. Security groups: sin `0.0.0.0/0` en puertos de administración o bases de datos.
- Ejecutar `terraform fmt` y `terraform validate` antes de proponer un cambio; mostrar el `plan`, no solo el código.
- Un cambio por PR, en una rama de feature. Nunca commit directo a `master`/`main`.

## Reportes
- Español, con tabla de hallazgos y severidad; incluir evidencia (comando y resultado resumido).
- No copiar datos sensibles (IPs completas de usuarios, contenido de objetos, credenciales).
- Excepciones aprobadas se registran en `exceptions.md` con motivo, responsable y fecha de revisión.
