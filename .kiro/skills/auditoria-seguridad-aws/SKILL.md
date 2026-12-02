---
name: auditoria-seguridad-aws
description: Audita una cuenta AWS en modo solo lectura (security groups con puertos abiertos, buckets S3 públicos, accesos root, usuarios sin MFA) y entrega un reporte con remediación propuesta y excepciones justificadas. Usar cuando se pida auditar, revisar postura de seguridad o accesos privilegiados.
---

# Auditoría de seguridad AWS (solo lectura)

## Reglas
- Solo comandos de lectura: `describe-*`, `list-*`, `get-*`. Nunca `delete`, `put`, `modify`, `authorize`, `revoke`.
- Usar perfil SSO de solo lectura: `--profile <perfil>`. Nunca claves en archivos.
- Remediar = **proponer** el comando o el cambio de Terraform. Una persona aprueba y aplica.
- Antes de reportar, leer `exceptions.md` del proyecto (si existe): recursos con excepción aprobada se marcan "Excepción", no "Hallazgo".

## Procedimiento
1. Confirmar cuenta y región: `aws sts get-caller-identity --profile <perfil>`.
2. **Puertos abiertos**: para cada región en alcance,
   `aws ec2 describe-security-groups --query "SecurityGroups[?IpPermissions[?contains(IpRanges[].CidrIp,'0.0.0.0/0')]]"`.
   Marcar alto: 22, 3389, 3306, 5432, 1433, 6379, 27017 abiertos a `0.0.0.0/0` o `::/0`.
3. **Buckets públicos**: `aws s3api list-buckets`; por bucket `get-public-access-block`, `get-bucket-policy-status`, `get-bucket-acl`. Reportar los que no tengan Block Public Access completo.
4. **Root y MFA**: `aws iam get-account-summary` (AccountMFAEnabled, AccountAccessKeysPresent); `aws iam generate-credential-report` y `get-credential-report` para usuarios sin MFA y llaves viejas (>90 días).
5. **Accesos root recientes**: `aws cloudtrail lookup-events --lookup-attributes AttributeKey=Username,AttributeValue=root --max-results 50`. Reportar hora, IP, si hubo MFA y si coincide con un cambio programado.

## Formato del reporte
Tabla por categoría: Recurso | Región | Severidad | Evidencia | Remediación propuesta | Estado (Hallazgo / Excepción).
Cerrar con: resumen de conteos, top 3 prioridades y qué excepciones conviene registrar.

## Salida
Guardar en `reportes/auditoria-YYYY-MM-DD.md`. No incluir secretos ni contenido de objetos.
