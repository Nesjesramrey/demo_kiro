# Stack técnico

- Serverless en AWS: Lambda + API Gateway / Function URL

- Repositorios en AWS CodeCommit (ramas dev, main, prod)

# Convenciones de datos

- Llaves de negocio: attuid (empleado) y clave_unica (tienda), nunca nombres

- Esquema "portal"; prefijo c_ para catálogos y t_ para transaccionales

# Seguridad

- Cero secretos en código: las credenciales se leen de AWS Secrets Manager

- Mínimo privilegio en IAM

- Toda función nueva lleva su prueba
