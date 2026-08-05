# Club de Remo de Veteranos de AIZBURUA - Sistema de Análisis y Gestión

Este repositorio contiene la aplicación web del **Club de Remo de Veteranos de AIZBURUA**, un sistema de análisis estratégico y gestión deportiva adaptado para remeros, entrenadores y administradores. 

La plataforma está diseñada con una estética premium, moderna y de alto rendimiento (tema oscuro con acentos dorados y rojos), utilizando un diseño responsivo adaptado tanto para dispositivos móviles como para pantallas de escritorio.

---

## 📂 Estructura del Proyecto

El proyecto está construido utilizando HTML5, Tailwind CSS (a través de CDN interactivo y dinámico) y Vanilla JavaScript. No requiere frameworks pesados como React o Angular, lo que garantiza una velocidad de carga óptima y un despliegue inmediato.

### Archivos de la Aplicación (HTML)

*   **`index.html`**: Página principal y Landing Page del Club. Incluye la presentación del equipo, patrocinadores, últimas noticias, accesos rápidos a los portales y el pie de página unificado con el indicador de versión `V1.5.0`.
*   **`historia.html`**: Línea de tiempo interactiva y narrativa histórica del club, desde su fundación hasta la consecución de la permanencia en la **Liga A en 2026** tras luchar contra el descenso directo y el play-off contra Bilbao.
*   **`contacto.html`**: Formulario de contacto oficial e integrado con el sistema de automatización externa. Permite el envío de mensajes con validación interactiva multilenguaje (Español/Euskera) y feedback visual integrado.
*   **`login.html`**: Portal de acceso unificado. Permite iniciar sesión mediante roles de simulación predefinidos (Remero, Entrenador, Administrador) o credenciales de usuario.
*   **`registro.html`**: Formulario de registro de nuevos remeros y aspirantes al club.
*   **`solicitar-reset.html`**: Formulario de recuperación de contraseña.
*   **`terminos.html`**: Página legal que detalla los Términos de Servicio y la Política de Privacidad del club.
*   **`dashboard-remero.html`**: Panel privado del deportista. Muestra métricas individuales de rendimiento (asistencia a entrenamientos, test de ergómetro de 2000m, vatios de potencia, estadísticas físicas y calendario de regatas).
*   **`dashboard-entrenador.html`**: Panel de control del cuerpo técnico. Permite el análisis avanzado de la plantilla, la monitorización de marcas grupales, la selección de tripulaciones y la planificación de entrenamientos.
*   **`dashboard-admin.html`**: Panel de control de administración. Permite gestionar roles, dar de alta embarcaciones, editar noticias de la portada, administrar inventario y supervisar logs de sistema.

---

## 🔌 Integraciones con n8n (Automatización Completa)

Toda la lógica dinámica de la plataforma (autenticación, registro, recuperación de contraseñas, envío de formularios y sincronización de datos de los paneles) está integrada de manera nativa con flujos de trabajo de **n8n** alojados en tu servidor de automatización (`https://appia.mi-lab.es/webhook/...`).

A continuación se detallan todos los webhooks activos en la aplicación y sus respectivos flujos:

---

### 1. Gestión de Contacto
*   **Webhook**: `POST https://appia.mi-lab.es/webhook/contacto-club`
*   **Origen**: `contacto.html`
*   **Funcionamiento**:
    *   **Validación**: JavaScript valida en cliente que *Nombre*, *Email* y *Mensaje* no estén vacíos y tengan un formato de correo correcto.
    *   **Estado de Envío (Loading)**: El botón se deshabilita y pasa a mostrar `ENVIANDO...`.
    *   **Payload (JSON)**:
        ```json
        {
          "nombre": "Nombre del usuario",
          "email": "correo@ejemplo.com",
          "asunto": "Asunto del mensaje",
          "mensaje": "Cuerpo del mensaje"
        }
        ```
    *   **Respuesta**: Si devuelve HTTP 200, muestra confirmación verde ("Mensaje enviado correctamente"), vacía los campos y restaura el botón. Si falla, muestra error rojo sin borrar los campos.

---

### 2. Autenticación, Registro y Seguridad (Flujos de Autenticación)
Estos flujos manejan la verificación y gestión de accesos al sistema mediante las automatizaciones en n8n:

#### 2.1 Login_Web
*   **Endpoint**: `POST https://appia.mi-lab.es/webhook/login`
*   **Activación**: Automático — Es el flujo que se invoca cuando hacemos login desde la web.
*   **Body recibido**: `{ email, password }` *(ya hasheado desde la web — NO hashear en n8n)*
*   **Respuesta 200**: `{ status, code: LOGIN_OK, rol, email, remero_record_id, usuario_id }`
*   **Redirección**: Remero → `dashboard-remero.html` | Entrenador → `dashboard-entrenador.html` | Admin → `dashboard-admin.html`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe email y password |
| `Buscar_Usuarios` | Airtable Search | Busca usuario por Username. Si no existe → 404 USUARIO_NO_ENCONTRADO |
| `IF_Bloqueado_Por_Admin` | IF | Verifica Activo === "No". Si bloqueado → 401 CUENTA_BLOQUEADA_ADMIN |
| `IF_Bloqueado` | IF | Verifica Activo === "No". Si bloqueado → 401 CUENTA_BLOQUEADA |
| `Verifica_password` | Code JS | Compara password recibido con Password_Hash. Calcula intentos_fallidos, bloqueado, usuario_activo. |
| `IF_Password_Correcta` | IF | Si password correcta → rama login OK. Si no → gestión de fallos. |
| `gestion_fallo` | Code JS | Incrementa intentos+1. Si >=3 bloquea. Genera mensaje con intentos restantes. Devuelve code: PASSWORD_INCORRECTA o CUENTA_BLOQUEADA |
| `Update_Intentos` | Airtable Update | Actualiza Intentos_Fallidos y Activo según resultado |
| `Respond_Error` | Respond to Webhook | 401 con code y mensaje |
| `Update_Login_OK` | Airtable Update | Actualiza Ultimo_Acceso, Total_Accesos+1, Historial_Accesos, Intentos_Fallidos=0 |
| `Respond_OK` | Respond to Webhook | 200 con rol, email, remero_record_id, usuario_id |

#### 2.2 RegistroWeb
*   **Endpoint**: `POST https://appia.mi-lab.es/webhook/registro`
*   **Activación**: Automático — Se invoca cuando pulsamos "Eres Nuevo/Registrate" desde la página web principal
*   **Body recibido**: `{ email, password }` *(ya hasheado desde la web)*
*   **Respuestas**: `200 OK` | `404 email no en Remeros` | `409 ya tiene cuenta`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe email y password hasheado |
| `Buscamos en Remeros` | Airtable Search | Busca email en tabla Remeros. Si no existe → 404 |
| `Buscamos en Usuarios` | Airtable Search | Verifica que no tenga ya cuenta. Si existe → 409 |
| `Crea Usuario` | Airtable Create | Crea en Usuarios: Username=email, Password_Hash, Rol=Remero, Activo=Si, Bloqueado_Por_Admin=No, Intentos_Fallidos=0, Total_Accesos=0 |
| `Respond OK` | Respond to Webhook | 200 `{ status: ok, code: REGISTRO_OK }` |

#### 2.3 Solicitar_Reset
*   **Endpoint**: `POST https://appia.mi-lab.es/webhook/solicitar-reset`
*   **Activación**: Automático — Es el flujo que se invoca cuando pulsamos Olvidé mi contraseña desde la Web
*   **Body recibido**: `{ email }`
*   **Respuestas**: `200 email enviado` | `404 email no encontrado`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe email |
| `Busca_Usuario` | Airtable Search | Busca email en Usuarios. Si no existe → 404 |
| `Genera_Token` | Code JS | Genera token aleatorio 32 chars. Calcula expiración: ahora+1h zona Europe/Madrid |
| `Guarda_Token` | Airtable Update | Actualiza Reset_Token y Token_Expiracion en Usuarios |
| `Envia_Email` | Gmail | Envía email HTML con botón → `https://appia.mi-lab.es/webhook/confirmar-reset?token=XXXXX` |
| `Respond_OK` | Respond to Webhook | 200 email enviado |

#### 2.4 Confirmar_Reset
*   **Endpoint**: `GET https://appia.mi-lab.es/webhook/confirmar-reset?token=XXXXX`
*   **Activación**: Automática — Es el flujo que se invoca cuando recibimos el mail para cambiar la contraseña debido a demasiados intentos de logado fallidos o también cuando desde la Web le pedimos Cambiar el password
*   **Respuesta**: Formulario HTML completo con diseño Aizburua bilingüe EU/ES
*   **IMPORTANTE**: Header `Content-Type: text/html; charset=utf-8`. El formulario llama a `/confirmar-reset-password`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook GET | Recibe token por query string |
| `Formato_Valido` | IF | Valida formato token con regex (32 chars alfanuméricos) |
| `Search records` | Airtable Search | Busca Reset_Token en Usuarios |
| `Token_Valido` | IF | Verifica que el token existe en Airtable |
| `Code in JavaScript` | Code JS | Verifica Token_Expiracion vs ahora. Extrae email y token. |
| `Token_Vigente` | IF | Verifica que no ha expirado |
| `Respond to Webhook` | Respond to Webhook | Devuelve HTML del formulario con token y email embebidos |
| `No Valido / Link Expiro` | Respond to Webhook | 400 con mensaje de error |

#### 2.5 Confirmar_Reset_Password
*   **Endpoint**: `POST https://appia.mi-lab.es/webhook/confirmar-reset-password`
*   **Activación**: Automática — Es el flujo que se invoca cuando configuramos la nueva contraseña una vez que recibimos el mail para cambiar la contraseña debido a demasiados intentos de logado fallidos.
*   **Body recibido**: `{ email, password_nuevo, token }` *(password_nuevo ya hasheado)*
*   **Tras éxito**: Muestra tick, cuenta atrás 5s y redirige a `login.html`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe email, password_nuevo hasheado y token |
| `Busca_Token` | Airtable Search | Busca Reset_Token en Usuarios. Si no existe → 400 |
| `Code_Hash` | Code JS | El password llega ya hasheado, se pasa directamente |
| `Update_Password` | Airtable Update | Actualiza Password_Hash, Reset_Token=" ", Token_Expiracion=" ", Activo=Si, Intentos_Fallidos=0 |
| `Respond_OK` | Respond to Webhook | 200 contraseña actualizada |

#### 2.6 Cambio_Password
*   **Endpoint**: `POST https://appia.mi-lab.es/webhook/cambio-password`
*   **Activación**: Automático — Es el flujo que se invoca cuando desde la página web del dashboard del remero, desde una sección de "Mi perfil" o "Configuración" donde el usuario introduce su contraseña actual y la nueva
*   **Body recibido**: `{ email, password_actual, password_nuevo }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe credenciales |
| `Busca_Usuario` | Airtable Search | Busca usuario por email |
| `Verifica_Password_Actual` | Code JS | Compara password_actual con Password_Hash guardado |
| `IF_Correcta` | IF | Si correcta → actualiza. Si no → 401 |
| `Update_Password` | Airtable Update | Actualiza Password_Hash con nueva contraseña |
| `Respond_OK` | Respond to Webhook | 200 contraseña actualizada |

---

### 3 Flujos de datos manuales

#### 3.1 Actualizar_Regatas

*   **Tipo**: Flujo manual con 3 subflujos paralelos
*   **Activación**: Automático — Lo ejecuto manualmente paso a paso para actualizar los datos, procesando los json de historico_regatas, plantilla remeros y scoring obtenidos de Antigravity
*   **Prerrequisito**: El entrenador sube los 3 JSONs de Antigravity a Google Drive
*   **JSONs**: `plantilla_remeros.json` | `historico-regatas.json` | `scorings_base_remeros.json`

##### SUBFLUJO A — Regatas Remadas

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `plantilla_remeros.json` | Google Drive | Descarga JSON de Google Drive |
| `Extract_from_file` | Extract_JSON | Extraemos el fichero descargado |
| `Busca_temporada` | Airtable Search | Busca la temporada activa |
| `Code JS` | Code JS | Extrae número de regatas remadas por remero |
| `Busca_Plantilla` | Airtable Search | Carga toda Plantilla_Temporadas (Execute Once) |
| `Code Cruce` | Code JS | Cruza en memoria por ID_Unico |
| `Update record` | Airtable Update | Actualiza campo "Regatas Remadas" en Plantilla_Temporadas |

##### SUBFLUJO B — Regatas y Participaciones

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Historico_regatas.json` | Google Drive | Descarga JSON historico-regatas.json |
| `Convertimos` | Extract From JSON | Extrae el JSON |
| `Code in JavaScript` | Code JS | Extrae datos de regata (nombre, fecha, lugar, puntos, posición) y alineación completa (patrón, proa, bancadas). Mapea modalidad: tandas→calles. Extrae condiciones meteorológicas. |
| `Switch` | Switch | Separa items por tipo: _tipo=regata o _tipo=remero |
| `Busca_Regatas_Existentes` | Airtable Search | Carga todas las Regatas existentes (Execute Once) |
| `Code_Verifica_Nueva` | Code JS | Verifica si cada regata ya existe en Airtable |
| `IF_Es_Nueva` | IF | Solo procesa regatas nuevas |
| `Actualizar Regatas` | Airtable Upsert | Create or Update en Regatas. Match por Nombre_Corto. Incluye todos los campos meteorológicos y de carrera. |
| `Busca_Plantilla_Temporadas` | Airtable Search | Carga toda Plantilla_Temporadas (Execute Once) |
| `Busca_Regatas` | Airtable Search | Carga todas las Regatas (Execute Once) |
| `Busca_Participaciones` | Airtable Search | Carga todas las Participaciones existentes (Execute Once) |
| `Solo no existentes` | Code JS | Cruza en memoria. Solo devuelve participaciones nuevas no existentes en Airtable. |
| `IF` | IF | Si skip=true no crea nada |
| `Create a record` | Airtable Create | Crea participación en Participaciones_Regatas |

##### SUBFLUJO C — Scorings

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `scoring.json` | Google Drive | Descarga JSON de scorings de Antigravity |
| `Extraemos` | Extract From JSON | Extrae el JSON |
| `Busca_temporada` | Airtable Search | Busca la temporada activa |
| `Codificamos` | Code JS | Extrae por remero: id_unico, nivel_tecnico, calidad_entrenamiento (campo Entrenamiento del JSON), bio scores de todas las posiciones |
| `Buscamos Remeros` | Airtable Search | Carga toda Plantilla_Temporadas |
| `Code Cruce Scorings` | Code JS | Cruza en memoria por ID_Unico |
| `Update Scorings` | Airtable Update | Actualiza Nivel_Tecnico, Calidad_Entrenamiento y todos los campos Bio en Plantilla_Temporadas |

---

### 4. Panel de Control del Remero

#### 4.1 Dashboard_Remero

*   **Endpoint**: `POST https://appia.mi-lab.es/webhook/dashboard-remero`
*   **Activación**: Automática — Es el flujo que se invoca cuando se loga con el rol de remero y carga el dashboard. También con el rol de admin y entrenador.
*   **Body recibido**: `{ remero_record_id, temporada (opcional — si no se envía coge la más reciente del remero) }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe `remero_record_id` y `temporada` opcional |
| `Busca_Ultima_Temporada` | Airtable Search | Carga temporada más reciente de tabla Temporadas (sort desc, limit 1, Execute Once) |
| `Busca_Remero` | Airtable Get | Obtiene datos del remero por `remero_record_id` |
| `Busca_Temporadas_Remero` | Airtable Search | Busca todas las fichas del remero en Plantilla_Temporadas usando FIND en ID_Unico |
| `Code_Determina_Temporada` | Code JS | Determina temporada a usar: recibida en body O más reciente del remero en Plantilla_Temporadas. Devuelve temporada, nombreRemero, temporadasDisponibles |
| `Busca_Plantilla_Remero` | Airtable Search | Busca ficha del remero en Plantilla_Temporadas por `ID_Unico="NOMBRE - Temp. AÑO"` |
| `Busca_Participaciones_Remero` | Airtable Search | Carga TODAS las participaciones sin filtro (Execute Once). Filtra en Code. |
| `Busca_Pesos_Remero` | Airtable Search | Carga TODOS los pesos sin filtro (Execute Once). Filtra en Code. |
| `Busca_Equipo_Completo` | Airtable Search | Busca toda la Plantilla_Temporadas usando `FIND("Temp. AÑO")` en ID_Unico. Para rankings anónimos. |
| `Busca_Regatas_Temporada` | Airtable Search | Busca regatas por `Temporada_Calculada=AÑO` (Always Output Data: ON) |
| `Busca_Calendario` | Airtable Search | Busca regatas del Calendario_Regatas por `Temporada_Calculada=AÑO` (Always Output Data: ON) |
| `Busca_Asistencias_Remero` | Airtable Search | Carga TODAS las asistencias sin filtro (Execute Once). Filtra en Code. |
| `Busca_Entrenamientos` | Airtable Search | Carga TODOS los entrenamientos sin filtro (Execute Once). Filtra en Code. |
| `Busca_Mis_Asistencias_entrenamientos` | Airtable Search | Carga TODAS las asistencias a los entrenamientos sin filtro (Execute Once). Filtra en Code. |
| `Busca_Avisos` | Airtable Search | Busca si hay avisos con el flag `activo = Si` |
| `Code_Construye_Response` | Code JS | Cruza todos los datos en memoria. Construye respuesta completa. |
| `Respond_OK` | Respond to Webhook | 200 con JSON completo |

#### 4.2 Registrar_Peso

*   **Endpoint**: `POST https://appia.mi-lab.es/webhook/registrar-peso`
*   **Activación**: Automático — Es el flujo que se invoca cuando desde la página web del dashboard del remero, introducimos un peso.
*   **Body recibido**: `{ remero_record_id, id_unico, temporada, peso, notas }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe datos del peso |
| `Busca_Nombre_Remero` | Airtable Get | Obtiene nombre del remero por `remero_record_id` |
| `Busca_Plantilla` | Airtable Search | Busca ficha en Plantilla_Temporadas por `ID_Unico` |
| `IF_Plantilla_Existe` | IF | Verifica que existe la ficha. Si no → 404 |
| `Create_Peso` | Airtable Create | Crea registro en Historial_Pesos con Remero_Temporada, Peso, Fecha=$now, Notas |
| `Respond_OK` | Respond to Webhook | 200 `{ status: ok, code: PESO_REGISTRADO }` |

#### 4.3 Confirmar_Asistencia

*   **Endpoint**: `POST https://appia.mi-lab.es/webhook/confirmar-asistencia`
*   **Activación**: Automático — Es el flujo que se invoca cuando desde la página web del dashboard del remero, confirmamos la asistencia a una regata
*   **Body recibido**: `{ remero_record_id, id_unico, id_calendario, asistencia ("Si"/"No") }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe confirmación de asistencia |
| `Busca_Plantilla` | Airtable Search | Busca ficha en Plantilla_Temporadas por `ID_Unico` |
| `Busca_Regata_Calendario` | Airtable Search | Busca regata en Calendario_Regatas por `ID_Calendario` |
| `Busca_Asistencia_Existente` | Airtable Search | Carga toda la tabla Asistencia_Regatas (sin filtro, Execute Once) |
| `Code_Busca_Existente` | Code JS | Filtra en memoria buscando combinación Remero_Temporada + Regata_Calendario. Devuelve existe:true/false e id del registro si existe. |
| `IF_Ya_Existe` | IF | Si existe → actualiza. Si no → crea nuevo. |
| `Actualiza_Asistencia` | Airtable Update | Actualiza Asistencia y Fecha_Confirmacion |
| `Crea_Asistencia` | Airtable Create | Crea nuevo registro con Remero_Temporada, Regata_Calendario, Asistencia, Fecha_Confirmacion |
| `Respond_OK` | Respond to Webhook | 200 `{ status: ok, code: ASISTENCIA_CONFIRMADA }` |

#### 4.4 Confirmar_Asistencia_Entrenamiento

*   **Endpoint**: `POST https://appia.mi-lab.es/webhook/confirmar-asistencia-entrenamiento`
*   **Activación**: Automático — El remero confirma o rechaza su asistencia a una sesión concreta
*   **Body recibido**: `{ remero_record_id, id_unico, entrenamiento_id, asistencia ("Si"/"No") }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe: `remero_record_id`, `id_unico`, `entrenamiento_id`, `asistencia` ("Si"/"No") |
| `Valida_Confirmacion` | Code JS | Valida `id_unico`, `entrenamiento_id` y `asistencia` (contra "Si"/"No") |
| `IF_Datos_Validos` | IF | `valido === true` |
| `Respond_Error` | Respond to Webhook | 400, DATOS_INVALIDOS, CORS |
| `Busca_Plantilla_Por_IdUnico` | Airtable Search | Plantilla_Temporadas, Return All ON — carga todo y filtra en memoria por `ID_Unico` |
| `Busca_Asistencias_Entreno_Existentes` | Airtable Search | Asistencia_Entrenamientos, Return All ON. Execute Once + Always Output Data: ON |
| `Code_Crea_O_Actualiza` | Code JS | Busca match remero+entrenamiento en memoria, determina si existe o hay que crear |
| `IF_Plantilla_Encontrada` | IF | Si no se encuentra el remero → 404 REMERO_NO_ENCONTRADO |
| `IF_Existe_Asistencia` | IF | Si ya existe fila → Update; si no → Create |
| `Actualiza_Asistencia / Crea_Asistencia` | Airtable Update/Create | Actualiza o crea Asistencia + Fecha_Confirmacion (Europe/Madrid) |
| `Respond_OK` | Respond to Webhook | 200, ASISTENCIA_CONFIRMADA, CORS |

---

### 5. Paneles de Entrenador y Administrador
Permiten la gestión colectiva del club, diseño de alineaciones de las traineras (bancadas) y control de usuarios.

#### 5.1 Dashboard_Entrenador

*   **Endpoint**: `POST https://appia.mi-lab.es/webhook/dashboard-entrenador`
*   **Activación**: Automática — al cargar pestaña EQUIPO en `dashboard-entrenador.html` o `dashboard-admin.html`
*   **Body recibido**: `{ temporada (opcional) }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe temporada opcional |
| `Busca_Temporadas` | Airtable Search | Carga todas las temporadas ordenadas desc (Execute Once) |
| `Code_Determina_Temporada` | Code JS | Determina temporada: recibida O más reciente. Devuelve temporada y temporadasDisponibles |
| `Busca_Plantilla_Equipo` | Airtable Search | Busca fichas de temporada usando `FIND("Temp. AÑO")` en ID_Unico (Execute Once) |
| `Busca_Remeros` | Airtable Search | Carga todos los remeros (Execute Once) |
| `Busca_Usuarios` | Airtable Search | Carga todos los usuarios (Execute Once) |
| `Busca_Regatas_Temporada` | Airtable Search | Regatas por Temporada_Calculada (Always Output Data: ON, Execute Once) |
| `Busca_Participaciones` | Airtable Search | Carga todas las participaciones (Always Output Data: ON, Execute Once) |
| `Busca_Pesos_Equipo` | Airtable Search | Carga todos los pesos (Always Output Data: ON, Execute Once) |
| `Busca_Calendario_Entrenador` | Airtable Search | Regatas del calendario por Temporada_Calculada (Always Output Data: ON, Execute Once) |
| `Busca_Asistencias_Equipo` | Airtable Search | Carga todas las asistencias (Always Output Data: ON, Execute Once) |
| `Busca_Avisos` | Airtable Search | Busca si hay avisos con el flag `activo = Si` |
| `Busca_Entrenamientos` | Airtable Search | Carga todos los entrenamientos (Always Output Data: ON, Execute Once) |
| `Busca_Asistencias_Entrenamientos_Equipo` | Airtable Search | Carga todas las asistencias (Always Output Data: ON, Execute Once) |
| `Code_Construye_Response` | Code JS | Cruza todos los datos en memoria. Construye equipo completo con asistencias, regatas con alineaciones, KPIs, calendario. |
| `Respond_OK` | Respond to Webhook | 200 con JSON completo |

#### 5.2 Actualizar_Nivel_Tecnico (también Calidad_Entrenamiento)

*   **Endpoint**: `POST https://appia.mi-lab.es/webhook/actualizar-nivel-tecnico`
*   **Activación**: Automático — Es el flujo que se invoca cuando desde el `dashboard_entrenador` actualizamos el nivel técnico o calidad entrenamiento de un remero
*   **Body recibido**: `{ id_unico, campo ("nivel_tecnico" o "calidad_entrenamiento"), valor }`
*   **Nota**: Un solo webhook gestiona ambos campos usando el parámetro "campo"

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe id_unico, campo y valor |
| `Busca_Plantilla` | Airtable Search | Busca ficha en Plantilla_Temporadas por ID_Unico. Si no existe → 404 |
| `IF_Existe` | IF | Verifica que la ficha existe |
| `Actualiza_Nivel` | Airtable Update | Actualiza campo indicado con expresión condicional: `Nivel_Tecnico={{ campo==="nivel_tecnico" ? valor : undefined }}` y `Calidad_Entrenamiento={{ campo==="calidad_entrenamiento" ? valor : undefined }}` |
| `Respond_OK` | Respond to Webhook | 200 `{ status: ok, code: NIVEL_ACTUALIZADO }` |

#### 5.3 Desbloquear_Usuario

*   **Endpoint**: `POST https://appia.mi-lab.es/webhook/desbloquear-usuario`
*   **Activación**: Automático — Es el flujo que se invoca cuando desbloqueamos la cuenta de un usuario desde `dashboard-admin.html`
*   **Body recibido**: `{ usuario_id }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe usuario_id |
| `Busca_Usuario` | Airtable Get | Obtiene usuario por ID. Si no existe → 404 |
| `IF_Existe` | IF | Verifica que el usuario existe |
| `Desbloquea_Usuario` | Airtable Update | Actualiza Activo=Si, Intentos_Fallidos=0 |
| `Respond_OK` | Respond to Webhook | 200 `{ status: ok, code: USUARIO_DESBLOQUEADO }` |

#### 5.4 Bloquear_Usuario

*   **Endpoint**: `POST https://appia.mi-lab.es/webhook/bloquear-usuario`
*   **Activación**: Manual — Es el flujo que se invoca cuando bloqueamos la cuenta de un usuario desde `dashboard-admin.html`
*   **Body recibido**: `{ usuario_id }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe usuario_id |
| `Busca_Usuario` | Airtable Get | Obtiene usuario por ID. Si no existe → 404 |
| `IF_Existe` | IF | Verifica que el usuario existe |
| `Bloquea_Usuario` | Airtable Update | Actualiza Activo=No, Intentos_Fallidos=3 |
| `Respond_OK` | Respond to Webhook | 200 `{ status: ok, code: USUARIO_BLOQUEADO }` |

#### 5.5 Alta_Remeros_Formulario

*   **Tipo**: Formulario web de n8n con estilo Aizburua
*   **Activación**: Automático/Manual — Hemos de pasar el link del formulario. Si solo precisamos actualizar el mail con rellenar el nombre y mail es suficiente
*   **URL formulario**: `https://appia.mi-lab.es/form/77de42e6-9ddb-4eeb-b02a-be1f49a122c9`
*   **Uso**: Alta de nuevos remeros y actualización de datos existentes

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `On form submission` | Form Trigger | Recibe: nombre, email, telefono, altura, fecha nacimiento, posicion, años remando |
| `Code` | Code JS | Filtra campos vacíos para no borrar datos existentes al actualizar parcialmente. Solo incluye campos con valor. |
| `Remero` | Airtable Upsert | Create or Update en tabla Remeros. Match por Nombre Completo. |
| `Search records` | Airtable Search | Busca la temporada actual en tabla Temporadas |
| `Temporadas` | Airtable Upsert | Create or Update en Plantilla_Temporadas. Match por ID_Unico. |
| `Form` | Form | Muestra "¡Eskerrik asko!" como confirmación |

#### 5.6 Alta_Remero

*   **Endpoint**: `POST https://appia.mi-lab.es/webhook/alta-remero`
*   **Activación**: Automático — Lo usamos para dar de alta a remeros nuevos desde el `dashboard-admin`
*   **Body recibido**: `{ nombre, email, altura, anios_previos, nivel_tecnico, calidad_entrenamiento, temporada }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe datos del nuevo remero |
| `Busca_Temporada` | Airtable Search | Busca la temporada en tabla Temporadas. Si no existe → 404 |
| `IF_Temporada_Existe` | IF | Verifica que la temporada existe |
| `Upsert_Remero` | Airtable Upsert | Create or Update en Remeros. Match por Nombre Completo. Campos: nombre (uppercase), email, altura, Anios_Previos, Fecha_Alta_Sistema=$now |
| `Upsert_Plantilla` | Airtable Upsert | Create or Update en Plantilla_Temporadas. Match por ID_Unico. Campos: ID_Unico, Remero, Temporada, Nivel_Tecnico, Calidad_Entrenamiento, Estado_Temporada=Activo |
| `Respond_OK` | Respond to Webhook | 200 `{ status: ok, code: REMERO_DADO_DE_ALTA }` |

#### 5.7 Publicar_Aviso

*   **Endpoint**: `POST https://appia.mi-lab.es/webhook/publicar-aviso`
*   **Activación**: Automático — Al pulsar "PUBLICAR AVISO" desde `dashboard-entrenador.html` o `dashboard-admin.html`
*   **Body recibido**: `{ titulo, mensaje, urgente, autor_nombre, autor_rol }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe: titulo, mensaje, urgente, autor_nombre, autor_rol. Respond mode: "responseNode" |
| `Valida_Aviso` | Code JS | Extrae y limpia (trim) los campos. Convierte urgente (boolean) a "Si"/"No". Valida que titulo, mensaje y autor_nombre no estén vacíos. Genera fecha en zona Europe/Madrid. Devuelve valido: true/false |
| `IF_Datos_Validos` | IF | Comprueba `{{ $json.valido }} === true` |
| `Respond_Error` | Respond to Webhook | (Rama FALSE) 400, `{ status: "error", code: "DATOS_INVALIDOS" }`. Headers CORS incluidos |
| `Crea_Aviso` | Airtable (Create) | (Rama TRUE) Crea registro en Avisos con Titulo, Mensaje, Urgente, Autor_Nombre, Autor_Rol, Fecha_Publicacion, y Activo = "Si" fijo |
| `Respond_OK` | Respond to Webhook | 200, `{ status: "ok", code: "AVISO_PUBLICADO", aviso_id: {{ $json.id }} }` (campo en modo expresión fx). Headers CORS incluidos |

#### 5.8 Borrar_Aviso

*   **Endpoint**: `POST https://appia.mi-lab.es/webhook/borrar-aviso`
*   **Activación**: Automático — al pulsar el icono de papelera sobre un aviso, desde `dashboard-entrenador.html` o `dashboard-admin.html`
*   **Body recibido**: `{ aviso_id, solicitante_nombre, solicitante_rol }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe: aviso_id. Respond mode: "responseNode" |
| `Valida_Aviso` | Code JS | Extrae y limpia aviso_id. Valida que no esté vacío |
| `IF_Id_Valido` | IF | Comprueba `{{ $json.valido }} === true` |
| `Respond_Error` | Respond to Webhook | (Rama FALSE) 400, `{ status: "error", code: "ID_INVALIDO" }`. Headers CORS incluidos |
| `Busca_Aviso_Original` | Airtable (Get) | Obtiene el aviso por el aviso_id |
| `Calcula_Permiso` | Code JS | Calcula si tiene permiso |
| `IF_Tiene_Permiso` | IF | Verifica si tiene permiso |
| `Desactiva_Aviso` | Airtable (Update) | (Rama TRUE) Update, no Delete — pone Activo = "No" en el registro indicado por aviso_id. El registro nunca se borra físicamente |
| `Respond_OK` | Respond to Webhook | 200, `{ status: "ok", code: "AVISO_DESACTIVADO" }`. Headers CORS incluidos |

#### 5.9 Publicar_Entrenamiento

*   **Endpoint**: `POST https://appia.mi-lab.es/webhook/publicar-entrenamiento`
*   **Activación**: Automático — al pulsar "Publicar" en el panel de entrenamientos del entrenador/admin
*   **Body recibido**: `{ fecha, tipo_sesion, notas, autor_nombre, autor_rol }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe: fecha, tipo_sesion, notas, autor_nombre, autor_rol |
| `Valida_Entrenamiento` | Code JS | Valida fecha, tipo_sesion (contra Gimnasio/Agua/Ambas) y autor_nombre no vacíos |
| `IF_Datos_Validos` | IF | Comprueba valido === true |
| `Respond_Error` | Respond to Webhook | (Rama FALSE) 400, DATOS_INVALIDOS, CORS |
| `Busca_Temporada_Activa` | Airtable Search | (Rama TRUE) Temporadas, Return All OFF, Limit 1, Sort Nombre_Temporada DESC |
| `Crea_Entrenamiento` | Airtable Create | Crea en Entrenamientos: Fecha, Tipo_Sesion, Notas, Temporada (enlazada), Activo="Si" |
| `Respond_OK` | Respond to Webhook | 200, ENTRENAMIENTO_PUBLICADO + entrenamiento_id (modo expresión fx), CORS |

#### 5.10 Editar_Entrenamiento

*   **Endpoint**: `POST https://appia.mi-lab.es/webhook/editar-entrenamiento`
*   **Activación**: Automático — Modificar fecha/tipo/notas de una sesión existente. Sin restricción de autor: cualquier Entrenador o Admin puede editar cualquier sesión
*   **Body recibido**: `{ entrenamiento_id, fecha, tipo_sesion, notas }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe: entrenamiento_id, fecha, tipo_sesion, notas |
| `Valida_Edicion` | Code JS | Valida entrenamiento_id, fecha y tipo_sesion (contra lista válida) |
| `IF_Datos_Validos` | IF | valido === true |
| `Respond_Error` | Respond to Webhook | 400, DATOS_INVALIDOS, CORS |
| `Actualiza_Entrenamiento` | Airtable Update | Match por id. Actualiza Fecha, Tipo_Sesion, Notas |
| `Respond_OK` | Respond to Webhook | 200, ENTRENAMIENTO_ACTUALIZADO, CORS |

#### 5.11 Borrar_Entrenamiento

*   **Endpoint**: `POST https://appia.mi-lab.es/webhook/borrar-entrenamiento`
*   **Activación**: Automático — Borrado real (no soft delete) de una sesión, con cascada sobre sus asistencias asociadas. Sin restricción de autor
*   **Body recibido**: `{ entrenamiento_id }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe: entrenamiento_id |
| `Valida_Entrenamiento_Id` | Code JS | Valida entrenamiento_id no vacío |
| `IF_Id_Valido` | IF | valido === true |
| `Respond_Error` | Respond to Webhook | 400, ID_INVALIDO, CORS |
| `Busca_Asistencias_Huerfanas` | Airtable Search | Todas las filas de Asistencia_Entrenamientos vinculadas a ese entrenamiento (filtra en memoria, no con filterByFormula sobre linked). Execute Once + Always Output Data: ON |
| `Prepara_Borrado_Asistencias` | Code JS | Filtra items vacíos, prepara array de IDs a borrar (o skip:true si no hay ninguna) |
| `IF_Hay_Asistencias_Que_Borrar` | IF | Comprueba si hay algo que borrar |
| `Borra_Asistencias_Huerfanas` | Airtable Delete | (Rama TRUE) Borra cada fila de asistencia asociada — sin Execute Once, se ejecuta una vez por cada una |
| `Borra_Entrenamiento` | Airtable Delete | Borra el registro de Entrenamientos. Execute Once: ON (para no duplicar si llegan varios items desde el borrado en cascada) |
| `Respond_OK` | Respond to Webhook | 200, ENTRENAMIENTO_BORRADO, CORS |

---

### 6. Flujos Automáticos

#### 6.1 Recordatorio_Peso

*   **Tipo**: Schedule Trigger
*   **Frecuencia**: Cada día a las 9:00 Europe/Madrid
*   **Objetivo**: Es el flujo que se ejecuta diariamente y busca los remeros que llevan más de x días de inactividad en el peso y les manda un mail recordatorio de actualizar el peso.

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Schedule` | Schedule Trigger | Se ejecuta cada día a las 9:00 |
| `Busca_Remeros_Inactivos` | Airtable Search | Busca en Plantilla_Temporadas donde Alerta_Inactividad >= 25 |
| `Loop` | Loop | Cogemos 1 a 1 |
| `IF_Hay_Inactivos` | IF | Si no hay inactivos → fin |
| `Busca_Email_Remero` | Airtable Get | Obtiene datos del remero por Remero[0] |
| `IF_Tiene_Email` | IF | Solo continúa si el remero tiene email. Si no → fin |
| `Envia_Email` | Gmail | Envía email HTML bilingüe EU/ES con botón de registro de peso → `https://appia.mi-lab.es/form/pesos` *(cambiar a URL del dashboard cuando esté desplegado)* |
| `Wait` | Wait | 5 segundos espera |

#### 6.2 Recordatorio_Asistencia

*   **Tipo**: Schedule Trigger
*   **Frecuencia**: Cada día a las 9:00 Europe/Madrid
*   **Objetivo**: Es el flujo que se ejecuta diariamente y busca los remeros que no han confirmado asistencia a regatas en los próximos 7 días

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Schedule` | Schedule Trigger | Se ejecuta cada día a las 9:00 |
| `Busca_Regatas_Proximas` | Airtable Search | Busca en Calendario_Regatas donde Fecha entre HOY y HOY+10 días |
| `IF_Hay_Regatas` | IF | Si no hay regatas próximas → fin |
| `Busca_Plantilla_Equipo` | Airtable Search | Carga toda Plantilla_Temporadas sin filtro (Execute Once) |
| `Busca_Asistencias` | Airtable Search | Carga toda Asistencia_Regatas sin filtro (Execute Once) |
| `Busca_Remeros` | Airtable Search | Carga todos los remeros (Execute Once) |
| `Code_Filtra_Sin_Confirmar` | Code JS | Para cada regata próxima y cada remero de la temporada: verifica si ya confirmó asistencia filtrando en memoria. Filtra plantilla por ID_Unico que contenga el año de la regata. Devuelve lista de `{email, nombre, nombreRegata, fechaRegata}` de los que no han confirmado y tienen email. |
| `Loop` | Loop | Cogemos 1 a 1 |
| `Envia_Recordatorio` | Gmail | Envía email HTML bilingüe EU/ES con botón → `login.html` *(cambiar a URL definitiva cuando esté desplegado)* |
| `Wait` | Wait | 5 segundos espera |

#### 6.3 Recordatorio_Asistencia_Entrenamientos

*   **Tipo**: Schedule Trigger
*   **Frecuencia**: Cada día a las 9:00 Europe/Madrid
*   **Objetivo**: Es el flujo que se ejecuta diariamente y busca los remeros que no han confirmado asistencia a los entrenamientos en los próximos 7 días

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Schedule` | Schedule Trigger | Se ejecuta cada día a las 9:00 |
| `Busca_Entrenamientos_Proximas` | Airtable Search | Busca en Entrenamientos donde Fecha entre HOY y HOY+7 días |
| `IF_Hay_Entrenamiento` | IF | Si no hay regatas próximas → fin |
| `Busca_Plantilla_Equipo_Actual` | Airtable Search | Carga toda Plantilla_Temporadas con filtro `=AND({Estado_Temporada}="Abierta", {Estado_Ficha}="Activo")` |
| `Busca_Asistencias_Entrenamientos` | Airtable Search | Carga toda Asistencia_Entrenamientos sin filtro (Execute Once) |
| `Busca_Remeros` | Airtable Search | Carga todos los remeros (Execute Once) |
| `Code_Filtra_Sin_Confirmar_Entrenamiento` | Code JS | Para cada próximo entrenamiento y cada remero de la temporada: verifica si ya confirmó asistencia filtrando en memoria. Filtra plantilla por ID_Unico que contenga el año de la regata. Devuelve lista de `{email, nombre, nombreEntrenamiento, fechaEntrenamiento}` de los que no han confirmado y tienen email. |
| `Loop` | Loop | Cogemos 1 a 1 |
| `Envia_Recordatorio` | Gmail | Envía email HTML bilingüe EU/ES con botón → `login.html` *(cambiar a URL definitiva cuando esté desplegado)* |
| `Wait` | Wait | 5 segundos espera |

---

## 📈 Últimas Mejoras y Actualizaciones Visuales

Recientemente hemos optimizado la interfaz y usabilidad de los paneles de usuario:

*   **Versión V1.5.0 - Simplificación de Consola de Administración, Carga Dinámica de Temporada Activa y Mejoras de Usabilidad**:
    - **Carga Dinámica de Temporada Activa (Sin Hardcode 2026)**: Se ha eliminado el valor por defecto "2026" hardcodeado en la función de carga inicial (`loadTrainerDashboardData()`). En la petición inicial (tanto para administrador como para entrenador), el cliente no fuerza una temporada fija, dejando que el backend devuelva automáticamente la **temporada activa actual en curso** (ej. 2027) y su plantilla correspondiente. Solo cuando el usuario interactúa explícitamente con el desplegable de temporadas se consulta una temporada histórica concreta.
    - **Depuración y Simplificación de Consola de Administración**: Se ha eliminado el módulo duplicado de `GESTIÓN DE ENTRENAMIENTOS` y la navegación asociada en la pestaña **Administración** (`dashboard-admin.html`). La Consola de Administración queda como un módulo global y limpio (no dependiente de temporadas) dedicado exclusivamente a la supervisión de usuarios, bloqueos de cuenta, registros de acceso, avisos del club y altas de remeros. La programación de entrenamientos permanece concentrada en la pestaña técnica de **Equipo/Entrenador**.
    - **Persistencia Visual de Asistencia en Regatas Finalizadas**: En la sección "CALENDARIO Y ASISTENCIA DE COMPETICIONES" (sección "Mis Datos" en `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`), la confirmación de asistencia realizada por el remero ("✅ SÍ ASISTIRÉ" / "❌ NO ASISTIRÉ") se mantiene visible y destacada mediante etiquetas/badges de estado incluso cuando la regata o competición ya ha pasado. Esto permite consultar el historial completo de elecciones en lugar de mostrar un guion neutro (`-`).
    - **Visualización de Notas al Pasar el Ratón por la Gráfica de Pesaje**: En las gráficas de control y evolución de peso (`lineChart` y `modalWeightChart`), al posicionar el ratón (hover) sobre cada punto de registro de peso, el tooltip emergente muestra la nota u observación asociada al pesaje (`Notas: ...` / `Oharrak: ...`), permitiendo una lectura directa del contexto del pesaje sin salir de la gráfica.
    - **Renombrado de Sección de Asistencia**: Se ha actualizado el título del bloque de asistencia de regatas a **"ASISTENCIA Y CONVOCATORIAS A REGATAS"** (`data-text-es`) / **"ASISTENTZIA ETA ESTROPADETAKO DEIALDIAK"** (`data-text-eu`) tanto en `dashboard-admin.html` (pestaña Equipo) como en `dashboard-entrenador.html`.
    - **Actualización de Navegación Pública (CONTACTO)**: Se ha reemplazado el enlace superfluo "CLUB" en la barra de navegación superior por **"CONTACTO"** (`data-text-es="CONTACTO"` / `data-text-eu="HARREMANA"`), redirigiendo directamente a la página de contacto (`contacto.html`) en todas las páginas públicas de acceso y registro (`login.html`, `index.html`, `historia.html`, `contacto.html`, `registro.html`, `solicitar-reset.html` y `terminos.html`).
    - **Sección 6 en Documentación Técnica (Flujos Automáticos)**: Documentación completa de los flujos de n8n/automáticos (`Recordatorio_Peso`, `Recordatorio_Asistencia` y `Recordatorio_Asistencia_Entrenamientos`).

*   **Versión V1.4.0 - Módulo de Próximos Entrenamientos y Desglose Interactivo de Asistencia**:
    - **Sección de Próximos Entrenamientos en Vista de Remero**: Se ha añadido la tarjeta de ancho completo "PRÓXIMOS ENTRENAMIENTOS" en la pestaña "Mis Datos" tanto del panel de entrenador como de administración y remero (`dashboard-entrenador.html`, `dashboard-admin.html`, `dashboard-remero.html`). Permite a los deportistas consultar las sesiones programadas en tiempo real y responder de forma rápida mediante los botones de confirmación ("✅ SÍ ASISTIRÉ" / "❌ NO ASISTIRÉ") vinculados al webhook `confirmar-asistencia-entrenamiento`.
    - **Menú Desplegable con Participantes por Estado en Entrenamientos**: En las tarjetas de entrenamientos del cuerpo técnico y administración, al pulsar sobre los botones de estado ("✓ Sí: N", "✗ No: N", "? Sin responder: N"), se despliega dinámicamente un panel interior estilizado que muestra el listado completo con los nombres de los remeros que han confirmado, rechazado o no han respondido aún a la convocatoria.
    - **Robustez en Parsing de Datos**: Se ha reforzado la función de extracción y filtrado de confirmaciones (`remeros_confirmados`, `asistencias`, `si_lista`, `no_lista`) permitiendo mapear correctamente los nombres de la plantilla a cada lista incluso cuando los nombres vengan como strings o dentro de objetos JSON.

*   **Versión V1.3.0 - Registro de Accesos, Nueva Columna de Total Accesos y Legibilidad de Tablas**:
    - **Nueva Columna "Total Accesos"**: Se ha incorporado una columna dedicada en la tabla de *Registro de Accesos* del panel de administración (`dashboard-admin.html`), que extrae y visualiza dinámicamente la propiedad `total_accesos` del objeto de remeros retornado por el JSON.
    - **Contraste y Diferenciación Visual en Encabezados**: Se han rediseñado los encabezados (`<thead>`) de las tablas de usuarios y registro de accesos en el panel de administración utilizando un fondo oscuro contrastado (`bg-[#18181c]`), borde inferior dorado (`border-b-2 border-yellow-500/50`) y tipografía dorada en negrita (`text-yellow-400 font-black`), permitiendo una clara separación visual respecto a las filas de datos.
    - **Formateo y Persistencia de Último Acceso**: Se ha optimizado la función de formateo y extracción de fechas de *Último Acceso*, agregando compatibilidad con múltiples formatos de fecha/ISO y almacenamiento local de marcas temporales al iniciar sesión en `login.html`.

*   **Versión V1.2.0 - Autorización y Gestión de Borrado de Avisos en Webhook**:
    - **Control de Borrado por Autor en Entrenadores**: En el panel de entrenador (`dashboard-entrenador.html`), el botón de borrar (icono de papelera) se muestra **únicamente si el autor del aviso coincide con el nombre del usuario con el que se ha iniciado sesión**. Si un comunicado fue publicado por otro técnico (por ejemplo, Javier) o por el Administrador, no aparecerá la papelera al acceder con una cuenta distinta. Cuando el usuario actual publica un aviso desde su propia cuenta, dicho aviso llevará su nombre como autor y mostrará el icono de borrar.
    - **Rol de Administrador (Acceso Global)**: En el panel de administración (`dashboard-admin.html`), el usuario con rol Administrador sí tiene permisos globales y verá el botón de borrado visible en todos los comunicados, pudiendo eliminar cualquier aviso de la lista independientemente de quién lo haya publicado.
    - **Nuevos Campos en Payload de Borrado**: Se actualizó la solicitud `POST https://appia.mi-lab.es/webhook/borrar-aviso` desde `dashboard-entrenador.html` y `dashboard-admin.html` para incluir los parámetros `solicitante_nombre` (obtenido dinámicamente de la sesión o perfil) y `solicitante_rol` (`"Entrenador"` o `"Admin"`).
    - **Gestión Defensiva de Respuestas HTTP 403 (Forbidden)**: En caso de que el webhook devuelva una respuesta de error `403`, el sistema muestra una notificación emergente estilizada en rojo `#e6231e` en el idioma seleccionado (Español o Euskera: *"No tienes permiso para borrar este aviso."* / *"Ez duzu ohar hau ezabatzeko baimenik."*), manteniendo el aviso en la lista sin alterarlo.

*   **Versión V1.1.0 - Menú Desplegable de Usuario, Modal de Cambio de Contraseña y Reportes Deportivos (Plentzia 2026)**:
    - **Menú Desplegable en Encabezado**: Se ha reemplazado la acción directa de cerrar sesión al hacer clic en el avatar por un menú desplegable interactivo (`#user-dropdown-menu`) con opciones estilizadas en Español y Euskera para "Cambiar Contraseña" y "Cerrar Sesión".
    - **Modal de Cambio de Contraseña**: Se ha rediseñado la funcionalidad de "Cambiar Contraseña" que antes se encontraba como una sección colapsable al final de la página. Ahora se abre como un diálogo modal flotante de alta fidelidad (`#password-change-modal`), con desenfoque de fondo (`backdrop-blur-sm`), transiciones de escala y listeners globales para cierre al hacer clic fuera del diálogo.
    - **Reportes Deportivos 2026 (Plentzia)**: Se han integrado los nuevos informes oficiales del club en la estructura pública (`/public/informes/2026/`):
        - `Informe_Aizburua_Plentzia.html`: Informe oficial y detallado de la Regata de Veteranos de Plentzia.
        - `Comparativa_Optimizacion_Plentzia.html`: Estudio de optimización táctica y comparativa de rendimiento entre remeros.

*   **Versión V1.0.1 - Normalización de Roles y Acceso Administrador Silencioso**:
    *   **Normalización Flexible de Roles**: Se ha implementado un sistema robusto de normalización lingüística para los roles devueltos por el Webhook de inicio de sesión (`login` de n8n). Esto asegura compatibilidad total si el sistema devuelve el rol en minúsculas, mayúsculas o con variaciones (`Admin`, `admin`, `administrador`, `entrenador`, `remero`).
    *   **Acceso Unificado**: Los administradores (`Admin` / `Administrador`) ahora tienen acceso directo y transparente para visualizar y navegar por los paneles de deportistas (`dashboard-remero.html`), técnicos (`dashboard-entrenador.html`) y administración (`dashboard-admin.html`), facilitando la supervisión deportiva global.
    *   **Análisis de Solicitudes en Red**: Se clarificó la carga de recursos en la consola de red de Chrome (F12). Al estar en el panel de control del administrador, el navegador realiza llamadas en segundo plano (`Fetch/XHR`) a los webhooks `/dashboard-remero` y `/dashboard-entrenador` para compilar de forma unificada la información que el administrador necesita monitorizar, lo cual es el comportamiento esperado y óptimo de la aplicación.
*   **Avisos de la Dirección Técnica (Rediseño de Anchura Completa)**: 
    *   Se ha reestructurado el panel de avisos en los tres tableros (`dashboard-remero.html`, `dashboard-entrenador.html`, `dashboard-admin.html`) para ocupar el ancho completo de la sección inferior, mejorando drásticamente la legibilidad de mensajes largos.
    *   Se han añadido bordes con código de color dinámico y micro-animaciones en hover (`hover:translate-x-1`) para destacar avisos urgentes (rojo) frente a informativos (amarillo).
    *   Se eliminó el enlace antiguo de "Ver todos los avisos pasados" para focalizar la experiencia en las notificaciones vigentes de forma más limpia.
*   **Gestión de Cuentas Bloqueadas por Administración**:
    *   Se ha implementado soporte completo para el nuevo código de respuesta `CUENTA_BLOQUEADA_ADMIN` en el portal de acceso (`login.html`), informando al usuario en Español o Euskera según su selección lingüística ("Tu cuenta ha sido bloqueada por el administrador. Contacta con el club." / "Zure kontua administratzaileak blokeatu du. Jarri harremanetan klubarekin.").
*   **Robustez del Código**: Se han añadido salvaguardas JavaScript (`null guards`) en los formularios y contenedores de los tableros para garantizar un renderizado libre de errores dinámicos.

---

## 🧹 Limpieza y Archivos Omitibles

Si deseas realizar una limpieza manual o quieres saber qué archivos no son necesarios para tu hosting en Vercel, aquí tienes la lista de lo que puedes omitir o eliminar sin riesgo:

### Archivos de Desarrollo (Omitibles / Eliminables en producción):
*   `dev-server.js`: Este es el servidor Express de desarrollo local que simula el entorno de AI Studio. **No es necesario en Vercel**, ya que Vercel sirve los archivos de forma estática directamente.
*   `metadata.json`: Metadatos específicos de la plataforma de desarrollo AI Studio. Puedes borrarlo o ignorarlo.
*   `.env.example`: Únicamente sirve para documentar variables de entorno en desarrollo si fuesen necesarias.
*   Carpeta `backups/`: Contiene copias de seguridad de versiones previas tomadas durante el desarrollo. **Puedes borrarla por completo** antes de subir el proyecto a GitHub.

### Archivos que SÍ deben mantenerse:
*   `build.js`: El script encargado de empaquetar, crear rutas absolutas en la carpeta `dist`, unificar el directorio `public` y garantizar que las mayúsculas/minúsculas de los archivos funcionen de forma insensible al caso en servidores Unix.
*   `package.json`: Contiene la configuración del script de construcción de Node que Vercel necesita para ejecutar `build.js`.
*   Directorio `public/` y `assets/`: Contienen todas las imágenes, logotipos oficiales, documentos y gráficos que la web necesita.

---

## 🚀 Configuración de Despliegue en Vercel (Evitar compilar carpeta `n8n`)

Si deseas mantener los archivos de flujos y respaldos de **n8n** en tu repositorio de GitHub para tener un control de versiones centralizado, pero **NO** quieres que Vercel los suba al entorno de producción ni desencadene compilaciones innecesarias cada vez que edites un flujo, hemos configurado dos mecanismos robustos:

### 1. Filtro local con `.vercelignore`
El archivo `.vercelignore` en la raíz del proyecto está configurado para que la CLI de Vercel y el compilador ignoren completamente la carpeta `n8n/` y sus archivos JSON durante el empaquetado:
```text
# Evitar que los archivos de respaldo de n8n se suban a la compilación de Vercel
n8n/
n8n-workflows/
*.json
!package.json
!metadata.json
```

### 2. Omitir compilación en Vercel ante cambios exclusivos en `n8n`
Para evitar que Vercel lance un nuevo despliegue en la nube cada vez que subas cambios a la carpeta `n8n` de tu repositorio de GitHub, configura el paso de compilación omitida (**Ignored Build Step**) siguiendo estos pasos:

1. En el panel principal del proyecto en **Vercel**, pulsa en el botón de los tres puntos suspensivos (`...`) de la tarjeta de tu proyecto (`desarrollo-aizburua`) y selecciona **Settings**.
2. En el menú lateral izquierdo de configuración, selecciona **Build and Deployment**.
3. Desplázate hacia abajo hasta la sección **Ignored Build Step**.
4. En el desplegable de **Behavior**, cambia la opción de *None* a **Custom**.
5. En el cuadro de texto de **Command** que aparece, introduce el siguiente comando Git:
   ```bash
   git diff --quiet HEAD^ HEAD -- . ':!n8n'
   ```
6. Pulsa en el botón **Save**.

**¿Qué hace este comando?**
Este comando compara el último commit (`HEAD`) con el anterior (`HEAD^`) ignorando todos los cambios ocurridos dentro del directorio `n8n`. 
* Si se han modificado archivos de la web (HTML, CSS, JS), el comando devuelve un código de salida `1` (lo que indica a Vercel que **SÍ** debe compilar).
* Si únicamente se han modificado archivos dentro de la carpeta `n8n`, el comando devuelve un código de salida `0` (lo que indica a Vercel que **NO** hay cambios relevantes para la web y omite de forma segura la compilación de ese despliegue).
