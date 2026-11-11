---
inclusion: fileMatch
fileMatchPattern: '**/*.sql'
---

# Datos y base de datos

- Llaves de negocio estables: `attuid` (empleado) y `clave_unica` (tienda). Nunca usar nombres como llave.
- Esquema `portal`; prefijo `c_` para catálogos y `t_` para transaccionales.
- Movimientos financieros en ledger inmutable (solo inserciones, correcciones por contra-asiento).
- Optimizar con evidencia: fragmentación de índices, Key Lookups, funciones parametrizadas (`@anio`).
- Documentos versionados: las versiones conviven, no se sobrescriben.
- Entregar DDL completo y documentación Word/PDF por cada modelo de datos.
