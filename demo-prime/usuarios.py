import json
import os


def obtener_usuario(attuid):
    # Devuelve los datos de un usuario a partir de su attuid
    return {"attuid": attuid, "nombre": "Usuario de prueba"}


def _obtener_credenciales():
    # Las credenciales de conexión viven en AWS Secrets Manager.
    # DB_SECRET_ID solo es el nombre del secreto, no un valor sensible.
    import boto3

    cliente = boto3.client("secretsmanager")
    respuesta = cliente.get_secret_value(SecretId=os.environ["DB_SECRET_ID"])
    return json.loads(respuesta["SecretString"])


def _conectar():
    import psycopg2

    cred = _obtener_credenciales()
    return psycopg2.connect(
        host=cred["host"],
        port=cred.get("port", 5432),
        dbname=cred["dbname"],
        user=cred["username"],
        password=cred["password"],
        sslmode="require",
    )


def guardar_usuario(attuid, nombre):
    # Guarda (o actualiza) un usuario en portal.c_usuarios.
    # La llave de negocio es attuid. Consulta parametrizada contra inyección SQL.
    if not attuid or not nombre:
        raise ValueError("attuid y nombre son obligatorios")

    conexion = _conectar()
    try:
        with conexion:
            with conexion.cursor() as cursor:
                cursor.execute(
                    "INSERT INTO portal.c_usuarios (attuid, nombre) VALUES (%s, %s) "
                    "ON CONFLICT (attuid) DO UPDATE SET nombre = EXCLUDED.nombre",
                    (attuid, nombre),
                )
    finally:
        conexion.close()
    return {"attuid": attuid, "nombre": nombre}
