---
inclusion: auto
name: primemx-seguridad
description: Seguridad desde el diseño PrimeMX (secretos, Entra ID, KMS, ISO 27001:2022, PII). Usar al manejar credenciales, accesos, datos personales o controles de seguridad.
---

# Seguridad desde el diseño

- Cero secretos en código: credenciales en AWS Secrets Manager.
- Acceso por grupos de Entra ID, con mínimo privilegio.
- La política de llaves KMS está bajo custodia de Dev & SecOps; no modificarla sin su aprobación.
- Cada desarrollo se traza a controles ISO 27001:2022 (p. ej. A.5.17 autenticación, A.8.5 autenticación segura). Documentar el control en la spec o el PR.
- PII aislada: RAM disk, GPO de descargas y detección de copia. No registrar PII en logs.
- 2FA físico (YubiKey) e inventario de cuentas corporativas en Bitwarden.
- Evaluar la seguridad de conectores y servicios de terceros antes de habilitarlos.
