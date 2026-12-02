---
name: aidlc-construction
description: Fase Construction de AI-DLC. Usar para dividir el trabajo entre roles (Lead, Product, Architect, Fullstack, Tester, Security, DevOps) con trazabilidad requisitos → diseño → código → pruebas y aprobación humana antes de implementar.
---

# AI-DLC: Construction (equipo de agentes)

Requisito previo: existe `PROJECT_CONTEXT.md` confirmado (ver skill `aidlc-inception`). Todos los roles lo leen primero.

## Roles
| Rol | Qué hace | Entrega |
| --- | --- | --- |
| Lead | Recibe la tarea y la envía al rol correcto | Asignación y siguiente paso |
| Product | Define alcance, especificación funcional y casos de prueba | `docs/spec.md` |
| Architect | Diseña la solución y documenta decisiones | `docs/design.md`, ADRs |
| Fullstack | Implementa el diseño aprobado, con pruebas | Código y pruebas |
| Tester | Valida pruebas y revisa seguridad del código | Informe de pruebas |
| Security | Revisa secretos, permisos (IAM) y buenas prácticas | Informe de seguridad |
| DevOps | Despliega y configura monitoreo | Despliegue y monitoreo |

## Flujo
```
Idea → Product → Architect → (aprobación humana) → Fullstack → Tester → DevOps
```
Security participa en el diseño (credenciales, IAM) y antes del despliegue.

## Reglas
1. Trazabilidad: cada requisito tiene ID (R1, R2…). El diseño, el código y las pruebas citan esos IDs.
2. Puerta humana obligatoria: Fullstack no empieza hasta que una persona apruebe `docs/design.md`. Registrar la aprobación en `PROJECT_CONTEXT.md`.
3. Cada rol hace solo lo suyo. Si necesita algo de otro rol, lo pide en su cierre; no lo hace.
4. Todo rol termina con este bloque:
   ```
   ## Siguiente paso
   - Rol siguiente: <rol>
   - Entregables listos: <archivos>
   - Pendiente de aprobación humana: <sí/no, qué>
   - Riesgos u omisiones: <lista>
   ```
5. Requiere aprobación humana: cambios de alcance, decisiones de arquitectura con impacto en costo o seguridad, cambios de permisos, despliegues y cualquier acción irreversible.
6. No debe hacerse: guardar secretos en código o logs, ampliar permisos sin pedirlo, saltarse pruebas, desplegar sin revisión de Security.

## Ejemplo: reseteo de contraseñas (VPN + ITM)
- Product: flujo de solicitud, validación de identidad, casos de prueba (identidad inválida, intentos repetidos, aprobación faltante).
- Architect: componentes, almacenamiento de auditoría, manejo de credenciales temporales.
- Security: valida manejo de credenciales y permisos mínimos.
- Límite: no se resetea ningún acceso sin identidad validada y aprobación.

## Configuración de los agentes
Ver skill `aidlc-agent-config`.
