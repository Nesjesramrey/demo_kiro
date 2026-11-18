import unittest
from unittest.mock import MagicMock, patch

import usuarios


def _conexion_falsa():
    conexion = MagicMock()
    cursor = conexion.cursor.return_value.__enter__.return_value
    return conexion, cursor


class GuardarUsuarioTest(unittest.TestCase):
    def test_inserta_con_consulta_parametrizada(self):
        conexion, cursor = _conexion_falsa()
        with patch.object(usuarios, "_conectar", return_value=conexion):
            resultado = usuarios.guardar_usuario("ab1234", "Ana")

        sql, params = cursor.execute.call_args[0]
        self.assertIn("portal.c_usuarios", sql)
        self.assertEqual(params, ("ab1234", "Ana"))
        self.assertEqual(resultado, {"attuid": "ab1234", "nombre": "Ana"})
        conexion.close.assert_called_once()

    def test_cierra_conexion_si_falla_la_consulta(self):
        conexion, cursor = _conexion_falsa()
        cursor.execute.side_effect = RuntimeError("fallo")
        with patch.object(usuarios, "_conectar", return_value=conexion):
            with self.assertRaises(RuntimeError):
                usuarios.guardar_usuario("ab1234", "Ana")
        conexion.close.assert_called_once()

    def test_rechaza_datos_vacios(self):
        with patch.object(usuarios, "_conectar") as conectar:
            with self.assertRaises(ValueError):
                usuarios.guardar_usuario("", "Ana")
            conectar.assert_not_called()


if __name__ == "__main__":
    unittest.main()
