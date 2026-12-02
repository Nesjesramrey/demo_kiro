---
name: analisis-waf-logs
description: Analiza logs de AWS WAF (S3, CloudWatch Logs o archivo local) para ver qué reglas bloquean más, desde qué países, y si hay bots verificados o tráfico legítimo bloqueado; propone ajustes de reglas en modo Count antes de Block. Usar al afinar o revisar un Web ACL.
---

# Análisis de logs de WAF

## Reglas
- Solo lectura sobre los logs y el Web ACL. No modificar el ACL: proponer cambios.
- Tratar IPs y user agents como datos personales: en el reporte, agregar por /24 o ASN cuando sea posible y no copiar logs crudos.
- Todo cambio propuesto va primero en **Count**, se observa 7 días y solo entonces pasa a **Block**.

## Procedimiento
1. Identificar la fuente: ruta local, bucket `aws-waf-logs-*` o log group. Confirmar rango de fechas.
2. Si es CloudWatch Logs, usar Logs Insights, por ejemplo:
   `stats count(*) as n by terminatingRuleId, action | sort n desc | limit 20`
   `filter action="BLOCK" | stats count(*) by httpRequest.country | sort count desc`
3. Métricas mínimas: top reglas por bloqueos; top países bloqueados; top URIs bloqueadas; ratio bloqueo/total por regla.
4. **Falsos positivos**: buscar bloqueos con
   - `labels` de bots verificados (`awswaf:managed:aws:bot-control:bot:verified`) bloqueados;
   - URIs de la app legítima (login, API de empleados) con bloqueo alto de una sola regla;
   - IPs de oficinas o VPN conocidas (`allowlist.md` del proyecto, si existe).
5. Para cada regla sospechosa proponer: excluir la sub-regla, añadir scope-down, o cambiar a Count, con el JSON/Terraform del cambio.

## Formato del reporte
1. Resumen del periodo y volumen.
2. Tabla de reglas: regla | bloqueos | % | riesgo de falso positivo.
3. Países y URIs principales.
4. Bots verificados / tráfico legítimo bloqueado (con evidencia).
5. Cambios propuestos (en Count) y plan de validación.

Guardar en `reportes/waf-YYYY-MM-DD.md`.
