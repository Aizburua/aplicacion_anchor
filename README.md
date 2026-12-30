# Club de Remo de Veteranos de AIZBURUA - Sistema de Análisis y Gestión

Este repositorio contiene la aplicación web del **Club de Remo de Veteranos de AIZBURUA**, un sistema integral de análisis estratégico, optimización deportiva y gestión de club adaptado para remeros, entrenadores y administradores. 

La plataforma está diseñada con una estética premium, moderna y de alto rendimiento (tema oscuro con acentos dorados y rojos carmesí), utilizando un diseño responsivo adaptado tanto para dispositivos móviles como para pantallas de escritorio.

---

## 🏛️ 1. Arquitectura General del Sistema

El sistema de gestión del Club Aizburua está compuesto por tres capas interconectadas:

1. **DATOS**: **Airtable** (Base: *Rendimiento Remeros*, ID: `appjGIh7zfanBTTSs`) — Almacena toda la información del club (plantilla, historiales, regatas, entrenamientos, usuarios, pesajes y avisos).
2. **BACKEND & ORQUESTACIÓN**: **n8n** (Instancia self-hosted: `https://aizburua.duckdns.org`) — Orquesta la lógica de negocio, cálculos de seguridad, envío de correos y persistencia mediante flujos de trabajo (workflows).
3. **FRONTEND**: **Web HTML5 / CSS3 / Vanilla JS** — Interfaz de usuario de alta velocidad sin dependencias pesadas, alojada y desplegada en **Vercel**.

### 1.1 Stack Tecnológico y Servicios

* **n8n Self-Hosted**: `https://aizburua.duckdns.org` (Versión 2.19.4).
* **Airtable API**: Base *Rendimiento Remeros* (`appjGIh7zfanBTTSs`), Credencial: `Ramon_Aizburua` (Token ID: `d9KfAlvFBgrq4Dd7`).
* **Google Drive**: Almacenamiento de ficheros JSON de entrada (`plantilla_remeros.json`, `historico-regatas.json`, `scorings_base_remeros.json`), Credencial: `Ramon_Drive`.
* **Gmail**: Envío de emails automáticos y recuperación de accesos, Credencial: `Gmail_Ramon`.
* **Hosting Frontend**: Vercel (distribución estática ultrarrápida).
* **Zona Horaria del Sistema**: `Europe/Madrid` (UTC+1 invierno, UTC+2 verano).

---

### 1.2 Archivos de la Aplicación (HTML)

* **`index.html`**: Página principal y Landing Page del Club. Incluye la presentación del equipo, patrocinadores, últimas noticias, accesos rápidos a los portales y el pie de página unificado con el distintivo de plataforma **ANCHOR™** (`PLATAFORMA DE GESTIÓN DEPORTIVA` / `Tecnología desarrollada por ANCHOR`) y el indicador de versión `V2.14.0` (compartido en las 10 vistas HTML).
* **`historia.html`**: Línea de tiempo interactiva y narrativa histórica del club, desde su fundación, el ascenso y permanencia en la **Liga A (2025-2026)**, hasta la temporada **2027** de renovación de plantilla y ambición competitiva.
* **`contacto.html`**: Formulario de contacto oficial e integrado con el sistema de automatización externa. Permite el envío de mensajes con validación interactiva multilenguaje (Español/Euskera) y feedback visual integrado.
* **`login.html`**: Portal de acceso unificado. Autentica usuarios con los **7 roles exactos** (`Remero`, `Entrenador`, `Entrenador y Remero`, `Supervisor`, `Supervisor y Remero`, `Admin`, `Admin_Demo`) mediante credenciales con protección contra fuerza bruta y redirige según el rol (`Remero` -> `dashboard-remero.html`, `Entrenador` / `Entrenador y Remero` / `Supervisor` / `Supervisor y Remero` -> `dashboard-entrenador.html`, `Admin` / `Admin_Demo` -> `dashboard-admin.html`).
* **`registro.html`**: Formulario de registro de nuevos remeros y aspirantes al club con validación contra la base de datos de remeros autorizados.
* **`solicitar-reset.html`**: Formulario de solicitud para la recuperación y restablecimiento seguro de contraseñas.
* **`terminos.html`**: Página legal que detalla los Términos de Servicio y la Política de Privacidad del club.
* **`dashboard-remero.html`**: Panel privado del deportista (admite `Remero`, `Entrenador y Remero`, `Supervisor y Remero`, `Admin` y `Admin_Demo`; redirige a `dashboard-entrenador.html` si el rol activo es `Entrenador` o `Supervisor`, y muestra el selector hacia Dirección Técnica para `Admin`, `Admin_Demo`, `Entrenador y Remero` y `Supervisor y Remero`). Muestra métricas individuales de rendimiento (asistencia a entrenamientos y calendario de regatas con línea compacta de recuentos de toda la plantilla —solo números, sin mostrar nombres—, test de 2000m, vatios, histórico de peso, bio-radar, el **Módulo Integral de Ergómetro** para registro de sesiones, y el **Ranking de Rendimiento en Ergómetro del Equipo** con podio Top 3, métrica **Eficiencia (`W/pal`)**, leyenda contextual + guía desplegable bilingüe, criterios de desempate por watts/metros y filtros).
* **`dashboard-entrenador.html`**: Panel de control del cuerpo técnico (admite `Admin`, `Admin_Demo`, `Entrenador`, `Entrenador y Remero`, `Supervisor` y `Supervisor y Remero`). Separa permisos de escritura técnica (solo `Admin`, `Entrenador` y `Entrenador y Remero`; modo solo lectura para `Supervisor` y `Supervisor y Remero`; escrituras simuladas en memoria para `Admin_Demo`) del bloque propio de remer@ *Mis Datos* (visible solo para `Entrenador y Remero`, `Supervisor y Remero`, `Admin` y `Admin_Demo`; oculto y sin llamadas a `/webhook/dashboard-remero` para `Entrenador` y `Supervisor` puros). Incluye análisis avanzado de la plantilla (con columnas automáticas `ERGÓMETRO [AUTO]` y `ENTRENAMIENTO [AUTO]` y resaltado de la posición BIO más adecuada), Simulador de 14 bancadas (`Pilar A + BIO`), convocatorias, gestión de sesiones, la **Ficha del Remero completa** y el **Ranking de Rendimiento en Ergómetro**.
* **`dashboard-admin.html`**: Panel de control de administración global (admite `Admin` y `Admin_Demo`; redirige a `dashboard-entrenador.html` si el rol activo es `Supervisor` o `Supervisor y Remero`). Permite gestionar roles, bloquear/desbloquear accesos, dar de alta deportistas, publicar comunicados, administrar el calendario de regatas, analizar la plantilla (con columnas automáticas `ERGÓMETRO [AUTO]` y `ENTRENAMIENTO [AUTO]`, resaltado de posición BIO más adecuada y Simulador de 14 bancadas con puntuación `Pilar A + BIO` + leyenda flotante por posición), la **Ficha del Remero completa** y la **Consola de Rendimiento en Ergómetro** (en pestañas *Mis Datos* y *Equipo*) con métrica **Eficiencia (`W/pal`)**, leyenda contextual + guía desplegable, actualización forzada en tiempo real y filtros multidimensionales.
* **`assets/auth-webhook.js`**: Módulo compartido cargado en `<head>` que centraliza el envío de la cabecera `Authorization: Bearer <token>` hacia los webhooks de n8n (`https://aizburua.duckdns.org/webhook/*`, excluyendo `/webhook/login`), gestiona la caducidad de sesión ante respuestas HTTP `401`/`403` (dejando pasar `403` para `Supervisor` y `Supervisor y Remero` sin expulsar la sesión), limpia el token al cerrar sesión, detecta sesiones heredadas sin token al iniciar la aplicación y centraliza la **capa de Modo Demo (`Admin_Demo`)**: helper `isDemo()`, enmascarado determinista de respuestas READ (`demoMask()` y `DEMO_MASK_PATHS`, incluyendo `companeros[].nombre`, `entrenamientos[].asistencias[].nombre` y `calendario[].asistencias[].nombre`), simulación local de 20 endpoints WRITE (~400 ms sin petición de red), identidad `"Demo Admin"` / `"demo.admin@example.com"` / `DEMO_LOGO_URL` y badge fijo `"DEMO MODE - fictitious data"`.

---

## 🗄️ 2. Base de Datos: Tablas de Airtable

Base de Airtable: **Rendimiento Remeros** | ID: `appjGIh7zfanBTTSs`

### 2.1 Tabla: Remeros
* **ID Airtable**: `tbloWzze757093JEY`
* **Descripción**: Tabla maestra de todos los remeros del club. Un registro por persona, independientemente de la temporada.

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `Nombre Completo` | Single line text (PK) | Campo principal. Siempre en MAYÚSCULAS (ej. `CLAUDIO`). |
| `Foto` | Attachment | Fotografía oficial del remero. |
| `Altura` | Number | Altura del deportista en centímetros. |
| `Fecha de Nacimiento` | Date | Fecha de nacimiento para el cálculo de veteranía. |
| `Email` | Email | Correo electrónico — se usa como identificador único (`username`) de login. |
| `Telefono` | Phone number | Teléfono de contacto. |
| `Edad` | Formula | Calculada automáticamente desde `Fecha de Nacimiento`. |
| `Anios_Previos` | Number | Años remando antes de entrar al club. |
| `Fecha_Alta_Sistema` | Date | Fecha de registro inicial en el sistema. |
| `Remando_Total` | Formula | `Anios_Previos + Contador_Temporadas`. |
| `Contador_Temporadas` | Count | Cuenta automática de temporadas vinculadas en `Plantilla_Temporadas`. |
| `Plantilla_Temporadas` | Link to Plantilla_Temporadas | Linked record — Fichas anuales por temporada. |
| `Usuarios` | Link to Usuarios | Linked record — Cuenta de acceso web vinculada. |

---

### 2.2 Tabla: Historial_Pesos
* **ID Airtable**: `tblmuir3gXdfXuxaY`
* **Descripción**: Registro histórico de pesajes de cada remero. Se añaden registros vía `dashboard-remero.html` o formulario n8n.

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `ID_Registro` | Formula (PK) | Identificador único auto-generado del pesaje. |
| `Remero_Temporada` | Link to Plantilla_Temporadas | Linked record — Ficha anual del remero. |
| `Peso` | Number | Peso corporal registrado en kilogramos (con decimales). |
| `Fecha` | Date | Fecha y hora exacta del pesaje. |
| `Notas` | Long text | Observaciones (ej. pesaje en ayunas, post-entreno, etc.). |
| `Fecha_Referencia` | Lookup | Lookup de `Remero_Temporada` -> `Fecha Ultimo Peso`. |
| `¿Es el ultimo?` | Single select | `Si` / `No`. |
| `Temporada_Calculada` | Formula | Año del pesaje. |

---

### 2.3 Tabla: Plantilla_Temporadas
* **ID Airtable**: `tblvxfclnfFhW5MI4`
* **Descripción**: Ficha anual de cada remero. Un registro por remero por temporada. Es el núcleo de cálculo deportivo: contiene scores neurológicos, biomecánicos, estados y estadísticas.

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `ID_Plantilla` | Formula (PK) | Auto: `{Nombre_Corto} & ' - Temp. ' & {Temporada}` (ej. `CLAUDIO - Temp. 2026`). |
| `ID_Unico` | Single line text | Igual que `ID_Plantilla` pero editable. Usado para match clave en n8n upserts. |
| `Remero` | Link to Remeros | Linked record al remero maestro (desactivar múltiples). |
| `Temporada` | Link to Temporadas | Linked record a la temporada deportiva. |
| `Posicion` | Single select | `Babor` / `Estribor` / `Babor y Estribor` / `Patron`. |
| `Estado_Ficha` | Single select | `Activo` / `Baja` / `Lesionado`. |
| `Estado_Temporada` | Single select | `Abierta` / `Cerrado`. |
| `Remando_Total_Congelado` | Number | Congela `Remando_Total` al cerrar temporada (Protocolo Fase 1). |
| `Anios_Remando_Temporada` | Formula | `IF(Estado_Temporada="Cerrado", Remando_Total_Congelado, Remando_Total_Lookup)`. Campo leído por dashboards para histórico. |
| `Regatas Remadas` | Number | Número total de regatas oficiales remadas en la temporada. |
| `Fecha Ultimo Peso` | Single line text | Fecha del último pesaje registrado en `Historial_Pesos`. |
| `Alerta_Inactividad` | Formula | Días sin pesarse (0 si `Estado_Temporada="Baja"` o cerrada). |
| `Nivel_Tecnico` | Number | Nivel técnico del remero (0-10), editable por el entrenador. |
| `Calidad_Entrenamiento` | Number | Calidad de entrenamiento (0-10), importado de Antigravity o editado. |
| `Puntos_Anios` | Formula | `MIN(Remando_Total_Lookup, 15) * 2`. Máximo 30 puntos. |
| `Puntos_Anios_Congelado` | Number | Congela `Puntos_Anios` al cerrar temporada. |
| `Puntos_Nivel` | Formula | `MIN(Nivel_Tecnico * 2, 20)`. Máximo 20 puntos. |
| `Puntos_Entreno` | Formula | `Calidad_Entrenamiento * 2`. Máximo 20 puntos. |
| `Score_Pilar_A` | Formula | `Puntos_Anios + Puntos_Nivel + Puntos_Entreno` (Máximo 70 puntos). |
| `Bio_Proa` | Number | Score biomecánico para posición Proa (0-10). |
| `Bio_B1_Marca` | Number | Score biomecánico para Bancada 1 (Marca). |
| `Bio_B2_Contramarca` | Number | Score biomecánico para Bancada 2 (Contramarca). |
| `Bio_B3B4B5_Motor` | Number | Score biomecánico para Bancadas 3, 4 y 5 (Motor). |
| `Bio_B6_Cobres` | Number | Score biomecánico para Bancada 6 (Cobres). |
| `Bio_Patron` | Number | Score biomecánico para Patrón. |
| `Remando_Total_Lookup` | Lookup | Lookup de `Remando_Total` desde tabla `Remeros`. |
| `Historial_Pesos` | Link to Historial_Pesos | Linked record con los pesajes históricos. |
| `Participaciones_Regatas` | Link to Participaciones_Regatas | Linked record con las regatas oficiales disputadas. |
| `Asistencia_Regatas` | Link to Asistencia_Regatas | Confirmaciones de asistencia al calendario de regatas. |

---

### 2.4 Tabla: Temporadas
* **ID Airtable**: `tblAKJwBbno0ikUh6`
* **Descripción**: Una fila por temporada deportiva del club.

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `Nombre_Temporada` | Single line text (PK) | Año de la temporada (ej. `2026`, `2027`). |
| `Fecha_Inicio` | Date | Fecha de inicio oficial de la temporada (ej. `01/10/2025`). |
| `Fecha_Fin` | Date | Fecha de fin oficial de la temporada (ej. `31/07/2026`). |
| `Estado` | Single select | `Activa` / `Cerrada`. |
| `Plantilla_Temporadas` | Link to Plantilla_Temporadas | Linked record con las fichas de esa temporada. |

---

### 2.5 Tabla: Regatas
* **ID Airtable**: `tblYN88eGDrAn1wpy`
* **Descripción**: Resultados técnicos y meteorológicos de regatas pasadas ya disputadas. Rellenada vía flujo `Actualizar_Regatas` con datos de Antigravity.

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `ID_Regata` | Formula (PK) | Auto: `{Nombre_Corto} & ' (' & YEAR(Fecha) & ')'` (ej. `Getxo (2026)`). |
| `Nombre_Corto` | Single line text | Nombre corto de la bandera/regata (ej. `Getxo`, `Plentzia`). |
| `Fecha` | Date | Fecha de celebración de la prueba. |
| `Lugar` | Single line text | Campo de regatas / Localidad. |
| `Temporada_Calculada` | Formula | `YEAR(Fecha)` — Año calculado automáticamente. |
| `Puntos_Aizburua` | Number | Puntos obtenidos por Aizburua en esa regata. |
| `Posicion_Regata` | Number | Posición clasificatoria de Aizburua en su tanda/grupo. |
| `Distancia_m` | Number | Distancia de la regata en metros (ej. `5556`). |
| `Num_Largos` | Number | Número de largos de la prueba. |
| `Num_Ciabogas` | Number | Número de ciabogas realizadas. |
| `Modalidad` | Single select | `contrareloj` / `calles`. |
| `Tanda` | Number | Número de tanda en la que compitió Aizburua. |
| `Calle` | Number | Calle asignada a la trainera de Aizburua. |
| `Calle_Optima` | Number | Calle óptima según análisis técnico. |
| `Hora_Salida` | Single line text | Hora de salida de Aizburua. |
| `Tiempo_Raw` | Single line text | Tiempo bruto de la trainera (ej. `20:45.32`). |
| `Tiempo_Final` | Single line text | Tiempo final con hándicap por edad aplicado. |
| `Handicap` | Single line text | Hándicap en segundos bonificado/penalizado. |
| `Total_En_Grupo` | Number | Total de traineras participantes en el grupo. |
| `Temperatura_Aire_C` | Number | Temperatura del aire en ºC. |
| `Viento_Kmh` | Number | Velocidad del viento en km/h. |
| `Viento_Direccion` | Single line text | Dirección del viento (ej. `NE`, `SW`). |
| `Olas_m` | Number | Altura de la ola en metros. |
| `Estado_Marea` | Single line text | Estado de la marea (ej. `Vaciante Fuerte`, `Pleamar`). |
| `Participaciones_Regatas` | Link to Participaciones_Regatas | Linked records con la tripulación de la regata. |

---

### 2.6 Tabla: Participaciones_Regatas
* **ID Airtable**: `tblVqmbwszJ23EdoO`
* **Descripción**: Tabla intermedia que vincula qué remero compitió en cada regata y en qué puesto de la trainera.

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `ID_Participacion` | Formula (PK) | Auto: `{Remero_Temporada} & ' -> ' & {Regata}`. |
| `Remero_Temporada` | Link to Plantilla_Temporadas | Linked record a la ficha del remero. |
| `Regata` | Link to Regatas | Linked record a la regata disputada. |
| `Puesto_Tripulacion` | Single line text | Posición en el bote (`Patron`, `Proa`, `1B`, `1E` ... `6E`). |
| `Puntos_Regata` | Lookup | Puntos logrados por la trainera en esa regata. |

---

### 2.7 Tabla: Usuarios
* **ID Airtable**: `tblUmt0HlflqGe4US`
* **Descripción**: Gestión de credenciales, seguridad y control de acceso web.

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `Username` | Single line text (PK) | Email del usuario — identificador de login. |
| `Password_Hash` | Single line text | Contraseña hasheada en cliente con algoritmo seguro Base64 (`password + email`). |
| `Rol` | Single select | `Remero` / `Entrenador` / `Entrenador y Remero` / `Supervisor` / `Supervisor y Remero` / `Admin` / `Admin_Demo`. |
| `Activo` | Single select | `Si` / `No` (Pasa a `No` si se bloquea por >=3 intentos fallidos). |
| `Bloqueado_Por_Admin` | Single select | `Si` / `No` (Bloqueo administrativo manual independiente). |
| `Remero` | Link to Remeros | Linked record al remero correspondiente. |
| `Email (from Remero)` | Lookup | Email del remero vía lookup. |
| `Ultimo_Acceso` | Single line text | Fecha y hora del último acceso exitoso (`yyyy-MM-dd HH:mm:ss`). |
| `Intentos_Fallidos` | Number | Contador de intentos fallidos consecutivos (bloqueo al llegar a 3). |
| `Total_Accesos` | Number | Contador acumulativo de accesos exitosos a la plataforma. |
| `Historial_Accesos` | Long text | Log de accesos: fecha \| Login OK (una línea por acceso). |
| `Reset_Token` | Single line text | Token temporal criptográfico de 32 caracteres para restablecer clave. |
| `Token_Expiracion` | Single line text | Marca temporal de expiración del token (validez: 1 hora). |

---

### 2.8 Tabla: Calendario_Regatas
* **ID Airtable**: `tblgyeD9vB94vXL4w`
* **Descripción**: Planificación de regatas futuras. Gestionada mediante los flujos n8n de publicación, edición y borrado.

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `Nombre_Corto` | Single line text (PK) | Nombre corto de la regata (debe coincidir con tabla `Regatas`). |
| `Fecha` | Date | Fecha y hora prevista de la regata. |
| `Lugar` | Single line text | Localidad / Campo de regatas. |
| `Temporada` | Link to Temporadas | Linked record a la temporada correspondiente. |
| `Temporada_Calculada` | Formula | `({Temporada})`. |
| `ID_Calendario` | Formula | `{Nombre_Corto} & ' (' & YEAR({Fecha}) & ')'` (ej. `Getxo (2026)`). |
| `Asistencia_Regatas` | Link to Asistencia_Regatas | Confirmaciones de asistencia de los deportistas. |

---

### 2.9 Tabla: Asistencia_Regatas
* **ID Airtable**: `tblxdebBHmkqyYME3`
* **Descripción**: Registro de asistencia de cada remero a las regatas del calendario futuro.

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `ID_Asistencia` | Formula (PK) | Identificador único auto-generado. |
| `Remero_Temporada` | Link to Plantilla_Temporadas | Ficha anual del remero. |
| `Regata_Calendario` | Link to Calendario_Regatas | Regata del calendario a la que responde. |
| `Asistencia` | Single select | `Si` / `No`. |
| `Fecha_Confirmacion` | DateTime | Fecha y hora exacta de la última respuesta. |

---

### 2.10 Tabla: Avisos
* **ID Airtable**: `tbleKQsn9qt6V3CwW`
* **Descripción**: Comunicados oficiales del cuerpo técnico o administración para toda la plantilla. Utiliza *soft delete* (`Activo = "No"`).

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `Titulo` | Single line text (PK) | Título del comunicado. |
| `Mensaje` | Long text | Cuerpo y detalles del aviso. |
| `Urgente` | Single select | `Si` / `No` (aplica distintivo rojo prioritario). |
| `Autor_Nombre` | Single line text | Nombre del autor que redactó el aviso. |
| `Autor_Rol` | Single select | `Entrenador` / `Admin`. |
| `Fecha_Publicacion` | Date | Fecha y hora generada por n8n en zona `Europe/Madrid`. |
| `Activo` | Single select | `Si` / `No` (Soft delete para preservar histórico). |
| `ID_Aviso` | Formula | `{Titulo} & ' (' & DATETIME_FORMAT({Fecha_Publicacion}, 'DD/MM/YYYY') & ')'`. |

---

### 2.11 Tabla: Entrenamientos
* **ID Airtable**: `tbl7JOPqGWrFCKzxI`
* **Descripción**: Sesiones de entrenamiento planificadas. Gestionadas por el cuerpo técnico con control de tipo e intensidad.

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `Fecha` | Date con hora (PK) | Fecha y hora exacta programada para la sesión. |
| `Tipo_Sesion` | Single select | `Gimnasio` / `Agua` / `Ambas`. |
| `Intensidad` | Single select | `Normal` / `Intenso` (determina pautas de recuperación y nutrición). |
| `Notas` | Long text | Indicaciones técnicas, material o punto de encuentro. |
| `Temporada` | Link to Temporadas | Linked record simple a la temporada correspondiente. |
| `Activo` | Single select | `Si` / `No` (Soft delete). |
| `ID_Entrenamiento` | Formula | `DATETIME_FORMAT({Fecha}, 'DD/MM/YYYY') & ' - ' & {Tipo_Sesion}`. |

---

### 2.12 Tabla: Asistencia_Entrenamientos
* **ID Airtable**: `tblY4eXaFljLsEd9C`
* **Descripción**: Respuestas de asistencia de los remeros a cada sesión de entrenamiento planificada.

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `ID_Asistencia` | Single line text (PK) | Campo primario simple. |
| `Remero_Temporada` | Link to Plantilla_Temporadas | Ficha anual del remero convocado. |
| `Entrenamiento` | Link to Entrenamientos | Sesión de entrenamiento asociada. |
| `Asistencia` | Single select | `Si` / `No` / `Otro horario`. |
| `Fecha_Confirmacion` | Date con hora | Fecha y hora de la confirmación. |

---

## 🔌 3. Integraciones con n8n (Automatización Completa)

Toda la lógica dinámica de la plataforma (autenticación, registro, recuperación de contraseñas, envío de formularios, publicación de avisos/sesiones/regatas y sincronización de datos) está integrada de manera nativa con flujos de trabajo de **n8n** alojados en `https://aizburua.duckdns.org/webhook/...`.

---

### 3.1 Gestión de Contacto

#### 3.1.1 Contacto_Club
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/contacto-club`
* **Origen**: `contacto.html`
* **Funcionamiento**:
  * **Validación**: JavaScript valida en cliente que *Nombre*, *Email* y *Mensaje* no estén vacíos y tengan un formato de correo correcto.
  * **Estado de Envío**: El botón muestra estado de carga (`ENVIANDO...`).
  * **Payload (JSON)**:
    ```json
    {
      "nombre": "Nombre del usuario",
      "email": "correo@ejemplo.com",
      "asunto": "Asunto del mensaje",
      "mensaje": "Cuerpo del mensaje"
    }
    ```
  * **Respuesta**: HTTP 200 devuelve confirmación visual verde, limpia los campos y restaura el botón. Si falla, notifica en rojo sin borrar el texto.

---

### 3.2 Autenticación, Registro y Seguridad (Flujos de Autenticación)

#### 3.2.1 Login_Web
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/login`
* **Activación**: Automático — Invocado al enviar el formulario de inicio de sesión desde `login.html` o `index.html`.
* **Body recibido**: `{ email, password }` *(password ya hasheado desde el navegador)*
* **Respuesta 200**: `{ status: "ok", code: "LOGIN_OK", rol: "Remero"|"Entrenador"|"Entrenador y Remero"|"Supervisor"|"Supervisor y Remero"|"Admin"|"Admin_Demo", email, remero_record_id, usuario_id, nombre, foto_url, token }` *(el campo `token` se almacena en `sessionStorage` junto al resto de datos de la sesión; `remero_record_id` puede venir vacío para `Supervisor`)*
* **Redirección**: Remero -> `dashboard-remero.html` | Entrenador / Entrenador y Remero / Supervisor / Supervisor y Remero -> `dashboard-entrenador.html` | Admin / Admin_Demo -> `dashboard-admin.html`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe email y password hasheado |
| `Buscar_Usuarios` | Airtable Search | Busca usuario por Username. Si no existe -> 404 `USUARIO_NO_ENCONTRADO` |
| `IF_Bloqueado_Por_Admin` | IF | Verifica `Bloqueado_Por_Admin === "Si"`. Si bloqueado -> 401 `CUENTA_BLOQUEADA_ADMIN` |
| `IF_Bloqueado` | IF | Verifica `Activo === "No"`. Si bloqueado -> 401 `CUENTA_BLOQUEADA` |
| `Verifica_password` | Code JS | Compara password recibido con `Password_Hash`. Calcula `intentos_fallidos`, `bloqueado`, `usuario_activo`. |
| `IF_Password_Correcta` | IF | Si password correcta -> rama login OK. Si no -> gestión de fallos. |
| `gestion_fallo` | Code JS | Incrementa intentos+1. Si >=3 bloquea cuenta (`Activo="No"`). Devuelve `PASSWORD_INCORRECTA` o `CUENTA_BLOQUEADA`. |
| `Update_Intentos` | Airtable Update | Actualiza `Intentos_Fallidos` y `Activo` según resultado. |
| `Respond_Error` | Respond to Webhook | 401 con código de error y mensaje contextual bilingüe. |
| `Update_Login_OK` | Airtable Update | Actualiza `Ultimo_Acceso`, `Total_Accesos + 1`, `Historial_Accesos`, `Intentos_Fallidos = 0`. |
| `Respond_OK` | Respond to Webhook | 200 con `rol`, `email`, `remero_record_id`, `usuario_id`, `nombre`, `foto_url` y `token`. |

#### 3.2.2 RegistroWeb
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/registro`
* **Activación**: Automático — Formulario de registro en `registro.html`.
* **Body recibido**: `{ email, password }` *(hasheado en cliente)*
* **Respuestas**: `200 OK` | `404 email no en Remeros` | `409 ya tiene cuenta`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe email y password hasheado |
| `Buscamos en Remeros` | Airtable Search | Busca email en tabla `Remeros`. Si no existe -> 404 |
| `Buscamos en Usuarios` | Airtable Search | Verifica que no exista cuenta previa. Si existe -> 409 |
| `Crea Usuario` | Airtable Create | Crea en `Usuarios`: `Username=email`, `Password_Hash`, `Rol=Remero`, `Activo=Si`, `Bloqueado_Por_Admin=No`, `Intentos_Fallidos=0`, `Total_Accesos=0` |
| `Respond OK` | Respond to Webhook | 200 `{ status: "ok", code: "REGISTRO_OK" }` |

#### 3.2.3 Solicitar_Reset
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/solicitar-reset`
* **Activación**: Automático — Formulario en `solicitar-reset.html`.
* **Body recibido**: `{ email }`
* **Respuestas**: `200 email enviado` | `404 email no encontrado`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe email del solicitante |
| `Busca_Usuario` | Airtable Search | Busca email en tabla `Usuarios`. Si no existe -> 404 |
| `Genera_Token` | Code JS | Genera token aleatorio seguro de 32 chars. Calcula expiración: `ahora + 1h` en `Europe/Madrid`. |
| `Guarda_Token` | Airtable Update | Actualiza `Reset_Token` y `Token_Expiracion` en `Usuarios`. |
| `Envia_Email` | Gmail | Envía correo HTML oficial con enlace -> `https://aizburua.duckdns.org/webhook/confirmar-reset?token=XXXXX` |
| `Respond_OK` | Respond to Webhook | 200 email enviado correctamente |

#### 3.2.4 Confirmar_Reset
* **Endpoint**: `GET https://aizburua.duckdns.org/webhook/confirmar-reset?token=XXXXX`
* **Activación**: Automática — Al pulsar el enlace recibido en el correo de recuperación.
* **Respuesta**: Formulario HTML interactivo con diseño Aizburua bilingüe EU/ES.

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook GET | Recibe token por query string |
| `Formato_Valido` | IF | Valida formato token con expresión regular (32 chars alfanuméricos) |
| `Search records` | Airtable Search | Busca `Reset_Token` en tabla `Usuarios` |
| `Token_Valido` | IF | Verifica existencia del token |
| `Code in JavaScript` | Code JS | Verifica si `Token_Expiracion >= ahora`. Extrae email y token. |
| `Token_Vigente` | IF | Verifica que no haya expirado |
| `Respond to Webhook` | Respond to Webhook | Devuelve HTML del formulario con token y email embebidos (`Content-Type: text/html`) |
| `No Valido / Link Expiro` | Respond to Webhook | 400 con mensaje de error |

#### 3.2.5 Confirmar_Reset_Password
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/confirmar-reset-password`
* **Activación**: Automática — Envío de la nueva contraseña desde el formulario de reset.
* **Body recibido**: `{ email, password_nuevo, token }`
* **Comportamiento**: Actualiza contraseña, limpia token, resetea intentos fallidos a 0, activa la cuenta (`Activo="Si"`) y redirige a `login.html`.

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe email, password_nuevo hasheado y token |
| `Busca_Token` | Airtable Search | Busca `Reset_Token` en `Usuarios`. Si no existe -> 400 |
| `Code_Hash` | Code JS | Valida y procesa el hash |
| `Update_Password` | Airtable Update | Actualiza `Password_Hash`, `Reset_Token=" "`, `Token_Expiracion=" "`, `Activo=Si`, `Intentos_Fallidos=0` |
| `Respond_OK` | Respond to Webhook | 200 contraseña actualizada |

#### 3.2.6 Cambio_Password
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/cambio-password`
* **Activación**: Automático — Invocado desde el modal flotante de "Cambiar Contraseña" en la barra superior de los dashboards.
* **Body recibido**: `{ email, password_actual, password_nuevo }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe credenciales |
| `Busca_Usuario` | Airtable Search | Busca usuario por email |
| `Verifica_Password_Actual` | Code JS | Compara `password_actual` hasheado con `Password_Hash` |
| `IF_Correcta` | IF | Si coincide -> actualiza. Si no -> 401 `PASSWORD_INCORRECTA` |
| `Update_Password` | Airtable Update | Actualiza `Password_Hash` con el nuevo hash |
| `Respond_OK` | Respond to Webhook | 200 contraseña actualizada con éxito |

---

### 3.3 Flujos de Datos Manuales

#### 3.3.1 Actualizar_Regatas
* **Tipo**: Flujo manual con 3 subflujos paralelos ejecutados para procesar los JSONs exportados de Antigravity.
* **Prerrequisito**: Subida de JSONs a Google Drive (`plantilla_remeros.json`, `historico-regatas.json`, `scorings_base_remeros.json`).

##### SUBFLUJO A — Regatas Remadas
| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `plantilla_remeros.json` | Google Drive | Descarga JSON de Google Drive |
| `Extract_from_file` | Extract_JSON | Extrae el archivo JSON |
| `Busca_temporada` | Airtable Search | Busca la temporada activa |
| `Code JS` | Code JS | Extrae número de regatas remadas por remero |
| `Busca_Plantilla` | Airtable Search | Carga toda `Plantilla_Temporadas` (Execute Once) |
| `Code Cruce` | Code JS | Cruza en memoria por `ID_Unico` |
| `Update record` | Airtable Update | Actualiza campo `Regatas Remadas` en `Plantilla_Temporadas` |

##### SUBFLUJO B — Regatas y Participaciones
| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Historico_regatas.json` | Google Drive | Descarga JSON de regatas históricas |
| `Convertimos` | Extract From JSON | Extrae el JSON |
| `Code in JavaScript` | Code JS | Extrae datos de regata (nombre, fecha, lugar, puntos, posición) y alineación completa (patrón, proa, bancadas). Mapea modalidad y meteorología. |
| `Switch` | Switch | Separa items por tipo: `_tipo=regata` o `_tipo=remero` |
| `Busca_Regatas_Existentes` | Airtable Search | Carga todas las regatas existentes (Execute Once) |
| `Code_Verifica_Nueva` | Code JS | Verifica si la regata ya existe en Airtable |
| `IF_Es_Nueva` | IF | Solo procesa regatas nuevas |
| `Actualizar Regatas` | Airtable Upsert | Create or Update en `Regatas`. Match por `Nombre_Corto`. |
| `Busca_Plantilla_Temporadas` | Airtable Search | Carga `Plantilla_Temporadas` (Execute Once) |
| `Busca_Regatas` | Airtable Search | Carga `Regatas` (Execute Once) |
| `Busca_Participaciones` | Airtable Search | Carga `Participaciones_Regatas` (Execute Once) |
| `Solo no existentes` | Code JS | Cruza en memoria y devuelve solo participaciones no existentes en Airtable |
| `IF` | IF | Si `skip=true` no crea nada |
| `Create a record` | Airtable Create | Inserta participación en `Participaciones_Regatas` |

##### SUBFLUJO C — Scorings
| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `scoring.json` | Google Drive | Descarga `scorings_base_remeros.json` de Drive |
| `Extraemos` | Extract From JSON | Extrae el JSON |
| `Busca_temporada` | Airtable Search | Busca la temporada activa |
| `Codificamos` | Code JS | Extrae por remero: `id_unico`, `nivel_tecnico`, `calidad_entrenamiento` y bio scores de todas las bancadas |
| `Buscamos Remeros` | Airtable Search | Carga `Plantilla_Temporadas` |
| `Code Cruce Scorings` | Code JS | Cruza en memoria por `ID_Unico` |
| `Update Scorings` | Airtable Update | Actualiza `Nivel_Tecnico`, `Calidad_Entrenamiento` y scores `Bio_*` en `Plantilla_Temporadas` |

---

### 3.4 Panel de Control del Remero

#### 3.4.1 Dashboard_Remero
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/dashboard-remero`
* **Activación**: Automática — Carga inicial del panel de remero (y consultas individuales desde el panel de entrenador/admin).
* **Body recibido**: `{ remero_record_id, temporada (opcional) }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe `remero_record_id` y `temporada` opcional |
| `Busca_Ultima_Temporada` | Airtable Search | Carga temporada más reciente (sort desc, limit 1, Execute Once) |
| `Busca_Remero` | Airtable Get | Obtiene datos del remero por `remero_record_id` |
| `Busca_Temporadas_Remero` | Airtable Search | Busca todas las fichas del remero en `Plantilla_Temporadas` usando `FIND` en `ID_Unico` |
| `Code_Determina_Temporada` | Code JS | Determina temporada a usar (recibida o más reciente). Devuelve `temporada`, `nombreRemero`, `temporadasDisponibles`. |
| `Busca_Plantilla_Remero` | Airtable Search | Busca ficha del remero en `Plantilla_Temporadas` por `ID_Unico="NOMBRE - Temp. AÑO"` |
| `Busca_Participaciones_Remero` | Airtable Search | Carga participaciones del remero filtradas por fórmula `SEARCH(ID_Unico, ARRAYJOIN({Remero_Temporada})) > 0` |
| `Busca_Pesos_Remero` | Airtable Search | Carga pesos del remero filtrados por fórmula `SEARCH(ID_Unico, ARRAYJOIN({Remero_Temporada})) > 0` |
| `Busca_Equipo_Completo` | Airtable Search | Busca toda la plantilla (`FIND("Temp. AÑO")` en `ID_Unico`) para rankings anónimos de equipo |
| `Busca_Regatas_Temporada` | Airtable Search | Busca regatas por `Temporada_Calculada=AÑO` (Always Output Data: ON) |
| `Busca_Calendario` | Airtable Search | Busca regatas del `Calendario_Regatas` por `Temporada_Calculada=AÑO` (Always Output Data: ON) |
| `Busca_Asistencias_Remero` | Airtable Search | Carga asistencias del remero filtradas por fórmula (Always Output Data: ON) |
| `Busca_Entrenamientos` | Airtable Search | Carga todos los entrenamientos de la temporada (Execute Once) |
| `Busca_Mis_Asistencias_entrenamientos` | Airtable Search | Carga asistencias del remero a entrenamientos |
| `Busca_Avisos` | Airtable Search | Busca comunicados oficiales con `Activo="Si"` |
| `Code_Construye_Response` | Code JS | Cruza datos en memoria. Filtra placeholders vacíos con `.filter(x => x.json.id)` y construye JSON completo (incluye `es_resumen` en raíz y en `historial_ergometro` para temporadas cerradas, `nota_ergometro` para el desglose de Pilar A desde la temporada `2027`, y los campos aditivos `companeros[]`, `entrenamientos[].asistencias[]` y `calendario[].asistencias[]` para el resumen de recuentos de asistencia). |
| `Respond_OK` | Respond to Webhook | 200 con JSON completo del dashboard |

#### 3.4.2 Registrar_Peso
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/registrar-peso`
* **Activación**: Automático — Al registrar un nuevo pesaje desde `#weight-form` (`submitWeightForm()`) en `dashboard-remero.html`, `dashboard-entrenador.html` o `dashboard-admin.html` (pestaña *Mis Datos*).
* **Body recibido**: `{ remero_record_id, peso, notas, temporada, fecha }`
  * `fecha` se envía unificada en los tres dashboards mediante `formatFechaToSpainISO(dateVal)` en formato ISO completo con hora local y zona horaria de España (`YYYY-MM-DDTHH:mm:ss.sss+01:00` / `+02:00`).

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe `remero_record_id`, `peso`, `notas`, `temporada` y `fecha` (ISO con hora y zona horaria) |
| `Busca_Nombre_Remero` | Airtable Get | Obtiene nombre del remero por `remero_record_id` |
| `Busca_Plantilla` | Airtable Search | Busca ficha en `Plantilla_Temporadas` por `ID_Unico` |
| `IF_Plantilla_Existe` | IF | Verifica que existe la ficha. Si no -> 404 |
| `Create_Peso` | Airtable Create | Crea registro en `Historial_Pesos` con `Remero_Temporada`, `Peso`, `Fecha` (fecha/hora recibida o `$now`), `Notas` |
| `Respond_OK` | Respond to Webhook | 200 `{ status: "ok", code: "PESO_REGISTRADO" }` |

#### 3.4.3 Confirmar_Asistencia
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/confirmar-asistencia`
* **Activación**: Automático — Al confirmar asistencia a una regata del calendario ("✅ SÍ ASISTIRÉ" / "❌ NO ASISTIRÉ").
* **Body recibido**: `{ remero_record_id, id_unico, id_calendario, asistencia ("Si"/"No") }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe confirmación de asistencia |
| `Busca_Plantilla` | Airtable Search | Busca ficha en `Plantilla_Temporadas` por `ID_Unico` |
| `Busca_Regata_Calendario` | Airtable Search | Busca regata en `Calendario_Regatas` por `ID_Calendario` |
| `Busca_Asistencia_Existente` | Airtable Search | Carga tabla `Asistencia_Regatas` (Execute Once) |
| `Code_Busca_Existente` | Code JS | Cruza en memoria por `Remero_Temporada + Regata_Calendario`. Devuelve `existe: true/false` e id. |
| `IF_Ya_Existe` | IF | Si existe -> actualiza; si no -> crea nuevo |
| `Actualiza_Asistencia` | Airtable Update | Actualiza `Asistencia` y `Fecha_Confirmacion` |
| `Crea_Asistencia` | Airtable Create | Crea nuevo registro en `Asistencia_Regatas` |
| `Respond_OK` | Respond to Webhook | 200 `{ status: "ok", code: "ASISTENCIA_CONFIRMADA" }` |

#### 3.4.4 Confirmar_Asistencia_Entrenamiento
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/confirmar-asistencia-entrenamiento`
* **Activación**: Automático — Respuesta de asistencia a una sesión de entrenamiento planificada.
* **Body recibido**: `{ remero_record_id, id_unico, entrenamiento_id, asistencia ("Si"/"No"/"Otro horario") }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe: `remero_record_id`, `id_unico`, `entrenamiento_id`, `asistencia` |
| `Valida_Confirmacion` | Code JS | Valida `id_unico`, `entrenamiento_id` y `asistencia` (contra "Si"/"No"/"Otro horario") |
| `IF_Datos_Validos` | IF | `valido === true` |
| `Respond_Error` | Respond to Webhook | 400, `DATOS_INVALIDOS`, CORS |
| `Busca_Plantilla_Por_IdUnico` | Airtable Search | Carga `Plantilla_Temporadas` y filtra en memoria por `ID_Unico` |
| `Busca_Asistencias_Entreno_Existentes` | Airtable Search | Carga `Asistencia_Entrenamientos` (Execute Once + Always Output Data: ON) |
| `Code_Crea_O_Actualiza` | Code JS | Busca match remero+entrenamiento en memoria |
| `IF_Plantilla_Encontrada` | IF | Si no se encuentra el remero -> 404 `REMERO_NO_ENCONTRADO` |
| `IF_Existe_Asistencia` | IF | Si existe -> Update; si no -> Create |
| `Actualiza_Asistencia / Crea_Asistencia` | Airtable Update/Create | Actualiza o crea `Asistencia` + `Fecha_Confirmacion` (`Europe/Madrid`) |
| `Respond_OK` | Respond to Webhook | 200, `ASISTENCIA_CONFIRMADA`, CORS |

#### 3.4.5 Registrar_Ergometro
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/registrar-ergometro`
* **Activación**: Automático — Al guardar una nueva sesión de remoergómetro desde el modal en `dashboard-remero.html`, `dashboard-entrenador.html` o `dashboard-admin.html`.
* **Carga de Histórico**: El listado histórico de sesiones se obtiene en la llamada de carga inicial del dashboard (`POST https://aizburua.duckdns.org/webhook/dashboard-remero`), en el array `historial_ergometro` (fechas UTC convertidas a `Europe/Madrid`, tiempos en segundos convertidos a formato `mm:ss` o `h:mm:ss`, desglose opcional de `intervalos`, paladas en `ppm` y cálculo de `ratio_potencia_peso` W/kg).
* **Body recibido (Modo "Con parciales")**:
  ```json
  {
    "id_unico": "CLAUDIO - Temp. 2026",
    "fecha": "2026-10-06 18:30",
    "tipo_prueba": "Entrenamiento",
    "tipo_banco": "Fijo",
    "intervalos": [
      { "tiempo": "5:00", "metros": 1250, "watts": 180, "paladas": 22 },
      { "tiempo": "5:00", "metros": 1240, "watts": 175, "paladas": 21 }
    ]
  }
  ```
* **Body recibido (Modo "Solo totales")**:
  ```json
  {
    "id_unico": "CLAUDIO - Temp. 2026",
    "fecha": "2026-10-06 18:30",
    "tipo_prueba": "Test",
    "tipo_banco": "Fijo",
    "tiempo_total": "15:00",
    "metros_totales": 3750,
    "watts_medios": 180,
    "paladas_medias": 22
  }
  ```
  *(Nota: El tiempo siempre se envía como string en formato `"mm:ss"` o `"hh:mm:ss"`, nunca como número entero para evitar que el backend lo interprete como segundos brutos).*
* **Respuestas esperadas y mapeo de errores**:
  * **200 OK**: `{ "status": "ok", "code": "ERGOMETRO_REGISTRADO", "resultado_id": "recXXXX" }` -> Cierra modal, feedback de confirmación y recarga automática del histórico.
  * **400 Bad Request**: `{ "status": "error", "code": "DATOS_INVALIDOS" }` -> Mensaje inline: *"Revisa los datos introducidos"*.
  * **404 Not Found**: `{ "status": "error", "code": "PLANTILLA_NO_ENCONTRADA" }` -> Mensaje inline: *"No se ha encontrado tu ficha de esta temporada"*.
  * **400 Bad Request**: `{ "status": "error", "code": "PESO_NO_REGISTRADO" }` -> Mensaje inline: *"Necesitas registrar tu peso antes de guardar una sesión de ergómetro"*.

---

### 3.5 Paneles de Entrenador y Administrador

Permiten la gestión colectiva del club, diseño táctico de alineaciones de las traineras (Simulador de Bancadas), publicación de comunicados, entrenamientos y regatas de calendario.

#### 3.5.1 Dashboard_Entrenador
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/dashboard-entrenador`
* **Activación**: Automática — Al cargar pestaña EQUIPO en `dashboard-entrenador.html` o `dashboard-admin.html`.
* **Body recibido**: `{ temporada (opcional) }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe temporada opcional |
| `Busca_Temporadas` | Airtable Search | Carga todas las temporadas ordenadas desc (Execute Once) |
| `Code_Determina_Temporada` | Code JS | Determina temporada (recibida o más reciente). Devuelve `temporada` y `temporadasDisponibles`. |
| `Busca_Plantilla_Equipo` | Airtable Search | Busca fichas de temporada usando `FIND("Temp. AÑO")` en `ID_Unico` (Execute Once) |
| `Busca_Remeros` | Airtable Search | Carga todos los remeros maestros (Execute Once) |
| `Busca_Usuarios` | Airtable Search | Carga todos los usuarios (Execute Once) |
| `Busca_Regatas_Temporada` | Airtable Search | Regatas por `Temporada_Calculada` (Always Output Data: ON, Execute Once) |
| `Busca_Participaciones` | Airtable Search | Carga todas las participaciones (Always Output Data: ON, Execute Once) |
| `Busca_Pesos_Equipo` | Airtable Search | Carga todos los pesos de la plantilla (Always Output Data: ON, Execute Once) |
| `Busca_Calendario_Entrenador` | Airtable Search | Regatas del calendario por `Temporada_Calculada` (Always Output Data: ON, Execute Once) |
| `Busca_Asistencias_Equipo` | Airtable Search | Carga todas las confirmaciones de regatas (Always Output Data: ON, Execute Once) |
| `Busca_Avisos` | Airtable Search | Carga avisos activos con `Activo="Si"` |
| `Busca_Entrenamientos` | Airtable Search | Carga todas las sesiones de entrenamiento (Always Output Data: ON, Execute Once) |
| `Busca_Asistencias_Entrenamientos_Equipo` | Airtable Search | Carga todas las confirmaciones a entrenamientos (Always Output Data: ON, Execute Once) |
| `Code_Construye_Response` | Code JS | Cruza todos los datos en memoria. Construye equipo completo con asistencias, regatas con alineaciones, KPIs, calendario, campo raíz/por remero `es_resumen` para temporadas cerradas y campos automáticos de rendimiento (`calidad_entrenamiento`, `nota_ergometro`, `ratio_ultimo_test`). |
| `Respond_OK` | Respond to Webhook | 200 con JSON completo del panel técnico |

#### 3.5.2 Actualizar_Nivel_Tecnico (también Calidad_Entrenamiento)
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/actualizar-nivel-tecnico`
* **Activación**: Automático — Al modificar el slider/input de nivel técnico o calidad de entrenamiento de un remero desde la tabla de plantilla.
* **Body recibido**: `{ id_unico, campo ("nivel_tecnico" o "calidad_entrenamiento"), valor }`
* **Nota**: Un solo webhook gestiona ambos campos de forma dinámica mediante el parámetro `campo`.

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe `id_unico`, `campo` y `valor` |
| `Busca_Plantilla` | Airtable Search | Busca ficha en `Plantilla_Temporadas` por `ID_Unico`. Si no existe -> 404 |
| `IF_Existe` | IF | Verifica que la ficha existe |
| `Actualiza_Nivel` | Airtable Update | Actualiza el campo correspondiente con expresión condicional: `Nivel_Tecnico={{ campo==="nivel_tecnico" ? valor : undefined }}` y `Calidad_Entrenamiento={{ campo==="calidad_entrenamiento" ? valor : undefined }}` |
| `Respond_OK` | Respond to Webhook | 200 `{ status: "ok", code: "NIVEL_ACTUALIZADO" }` |

#### 3.5.3 Desbloquear_Usuario
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/desbloquear-usuario`
* **Activación**: Automático — Al pulsar "Desbloquear" en la tabla de usuarios del panel de administración (`dashboard-admin.html`).
* **Body recibido**: `{ usuario_id }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe `usuario_id` |
| `Busca_Usuario` | Airtable Get | Obtiene usuario por ID. Si no existe -> 404 |
| `IF_Existe` | IF | Verifica que el usuario existe |
| `Desbloquea_Usuario` | Airtable Update | Actualiza `Activo=Si`, `Intentos_Fallidos=0` |
| `Respond_OK` | Respond to Webhook | 200 `{ status: "ok", code: "USUARIO_DESBLOQUEADO" }` |

#### 3.5.4 Bloquear_Usuario
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/bloquear-usuario`
* **Activación**: Manual — Al pulsar "Bloquear" en la tabla de usuarios de `dashboard-admin.html`.
* **Body recibido**: `{ usuario_id }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe `usuario_id` |
| `Busca_Usuario` | Airtable Get | Obtiene usuario por ID. Si no existe -> 404 |
| `IF_Existe` | IF | Verifica que el usuario existe |
| `Bloquea_Usuario` | Airtable Update | Actualiza `Activo=No`, `Intentos_Fallidos=3` |
| `Respond_OK` | Respond to Webhook | 200 `{ status: "ok", code: "USUARIO_BLOQUEADO" }` |

#### 3.5.5 Alta_Remeros_Formulario
* **Tipo**: Formulario web de n8n con diseño corporativo Aizburua.
* **Activación**: Automático / Manual vía enlace público.
* **URL formulario**: `https://aizburua.duckdns.org/form/77de42e6-9ddb-4eeb-b02a-be1f49a122c9`
* **Uso**: Alta de nuevos remeros y actualización parcial de datos personales.

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `On form submission` | Form Trigger | Recibe: `nombre`, `email`, `telefono`, `altura`, `fecha_nacimiento`, `posicion`, `anios_remando` |
| `Code` | Code JS | Filtra campos vacíos para no sobreescribir datos existentes en actualizaciones parciales |
| `Remero` | Airtable Upsert | Create or Update en tabla `Remeros`. Match por `Nombre Completo`. |
| `Search records` | Airtable Search | Busca la temporada actual en tabla `Temporadas` |
| `Temporadas` | Airtable Upsert | Create or Update en `Plantilla_Temporadas`. Match por `ID_Unico`. |
| `Form` | Form | Muestra pantalla de agradecimiento y confirmación (*"¡Eskerrik asko!"*) |

#### 3.5.6 Alta_Remero
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/alta-remero`
* **Activación**: Automático — Formulario modal de alta de remero en `dashboard-admin.html`.
* **Body recibido**: `{ nombre, email, altura, anios_previos, nivel_tecnico, calidad_entrenamiento, temporada }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe datos del nuevo remero |
| `Busca_Temporada` | Airtable Search | Busca la temporada en tabla `Temporadas`. Si no existe -> 404 |
| `IF_Temporada_Existe` | IF | Verifica que la temporada existe |
| `Upsert_Remero` | Airtable Upsert | Create or Update en `Remeros`. Match por `Nombre Completo`. Campos: `nombre` (uppercase), `email`, `altura`, `Anios_Previos`, `Fecha_Alta_Sistema=$now` |
| `Upsert_Plantilla` | Airtable Upsert | Create or Update en `Plantilla_Temporadas`. Match por `ID_Unico`. Campos: `ID_Unico`, `Remero`, `Temporada`, `Nivel_Tecnico`, `Calidad_Entrenamiento`, `Estado_Temporada=Activo` |
| `Respond_OK` | Respond to Webhook | 200 `{ status: "ok", code: "REMERO_DADO_DE_ALTA" }` |

#### 3.5.7 Publicar_Aviso
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/publicar-aviso`
* **Activación**: Automático — Al pulsar "PUBLICAR AVISO" en `dashboard-entrenador.html` o `dashboard-admin.html`.
* **Body recibido**: `{ titulo, mensaje, urgente, autor_nombre, autor_rol }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe: `titulo`, `mensaje`, `urgente`, `autor_nombre`, `autor_rol`. Respond mode: `responseNode` |
| `Valida_Aviso` | Code JS | Extrae y limpia (`trim`) los campos. Convierte `urgente` booleano a `"Si"`/`"No"`. Valida campos obligatorios. Genera marca temporal en `Europe/Madrid`. |
| `IF_Datos_Validos` | IF | Comprueba `{{ $json.valido }} === true` |
| `Respond_Error` | Respond to Webhook | (Rama FALSE) 400, `{ status: "error", code: "DATOS_INVALIDOS" }`, CORS |
| `Crea_Aviso` | Airtable Create | (Rama TRUE) Crea registro en `Avisos` con `Titulo`, `Mensaje`, `Urgente`, `Autor_Nombre`, `Autor_Rol`, `Fecha_Publicacion`, y `Activo="Si"` |
| `Respond_OK` | Respond to Webhook | 200, `{ status: "ok", code: "AVISO_PUBLICADO", aviso_id: {{ $json.id }} }`, CORS |

#### 3.5.8 Borrar_Aviso
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/borrar-aviso`
* **Activación**: Automático — Al pulsar la papelera de un comunicado en los dashboards.
* **Body recibido**: `{ aviso_id, solicitante_nombre, solicitante_rol }`
* **Comportamiento**: Realiza *soft delete* (`Activo="No"`) validando permisos de autoría (Entrenador solo borra sus propios avisos; Administrador tiene permisos globales).

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe: `aviso_id`, `solicitante_nombre`, `solicitante_rol`. Respond mode: `responseNode` |
| `Valida_Aviso` | Code JS | Valida `aviso_id` no vacío |
| `IF_Id_Valido` | IF | Comprueba validez del ID |
| `Respond_Error` | Respond to Webhook | (Rama FALSE) 400, `{ status: "error", code: "ID_INVALIDO" }`, CORS |
| `Busca_Aviso_Original` | Airtable Get | Obtiene el aviso por `aviso_id` |
| `Calcula_Permiso` | Code JS | Verifica si el solicitante es autor del aviso o tiene rol Administrador |
| `IF_Tiene_Permiso` | IF | Si no tiene permiso -> 403 Forbidden |
| `Desactiva_Aviso` | Airtable Update | (Rama TRUE) Update: actualiza `Activo="No"`. El registro se conserva en base de datos. |
| `Respond_OK` | Respond to Webhook | 200, `{ status: "ok", code: "AVISO_DESACTIVADO" }`, CORS |

#### 3.5.9 Publicar_Entrenamiento
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/publicar-entrenamiento`
* **Activación**: Automático — Al programar una sesión en el panel de entrenamientos.
* **Body recibido**: `{ fecha, tipo_sesion, intensidad, notas, autor_nombre, autor_rol }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe: `fecha`, `tipo_sesion`, `intensidad`, `notas`, `autor_nombre`, `autor_rol` |
| `Valida_Entrenamiento` | Code JS | Valida `fecha`, `tipo_sesion` (contra `Gimnasio`/`Agua`/`Ambas`), `intensidad` (`Normal`/`Intenso`) |
| `IF_Datos_Validos` | IF | `valido === true` |
| `Respond_Error` | Respond to Webhook | (Rama FALSE) 400, `DATOS_INVALIDOS`, CORS |
| `Busca_Temporada_Activa` | Airtable Search | (Rama TRUE) Busca la temporada activa en tabla `Temporadas` (limit 1, sort desc) |
| `Crea_Entrenamiento` | Airtable Create | Crea en `Entrenamientos`: `Fecha`, `Tipo_Sesion`, `Intensidad`, `Notas`, `Temporada` (linked array), `Activo="Si"` |
| `Respond_OK` | Respond to Webhook | 200, `ENTRENAMIENTO_PUBLICADO` + `entrenamiento_id`, CORS |

#### 3.5.10 Editar_Entrenamiento
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/editar-entrenamiento`
* **Activación**: Automático — Modificación de fecha, tipo, intensidad o notas de una sesión existente. Sin restricción de autor (Entrenador o Admin).
* **Body recibido**: `{ entrenamiento_id, fecha, tipo_sesion, intensidad, notas }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe: `entrenamiento_id`, `fecha`, `tipo_sesion`, `intensidad`, `notas` |
| `Valida_Edicion` | Code JS | Valida `entrenamiento_id`, `fecha`, `tipo_sesion` e `intensidad` |
| `IF_Datos_Validos` | IF | `valido === true` |
| `Respond_Error` | Respond to Webhook | 400, `DATOS_INVALIDOS`, CORS |
| `Actualiza_Entrenamiento` | Airtable Update | Match por ID. Actualiza `Fecha`, `Tipo_Sesion`, `Intensidad`, `Notas` |
| `Respond_OK` | Respond to Webhook | 200, `ENTRENAMIENTO_ACTUALIZADO`, CORS |

#### 3.5.11 Borrar_Entrenamiento
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/borrar-entrenamiento`
* **Activación**: Automático — Borrado real con cascada sobre sus asistencias asociadas en `Asistencia_Entrenamientos`.
* **Body recibido**: `{ entrenamiento_id }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe: `entrenamiento_id` |
| `Valida_Entrenamiento_Id` | Code JS | Valida `entrenamiento_id` no vacío |
| `IF_Id_Valido` | IF | `valido === true` |
| `Respond_Error` | Respond to Webhook | 400, `ID_INVALIDO`, CORS |
| `Busca_Asistencias_Huerfanas` | Airtable Search | Carga asistencias vinculadas a esa sesión (Execute Once + Always Output Data: ON) |
| `Prepara_Borrado_Asistencias` | Code JS | Prepara array de IDs a borrar (o `skip: true` si no hay) |
| `IF_Hay_Asistencias_Que_Borrar` | IF | Comprueba si existen filas asociadas |
| `Borra_Asistencias_Huerfanas` | Airtable Delete | (Rama TRUE) Elimina cada registro de asistencia vinculado |
| `Borra_Entrenamiento` | Airtable Delete | Elimina el registro de `Entrenamientos` (Execute Once: ON) |
| `Respond_OK` | Respond to Webhook | 200, `ENTRENAMIENTO_BORRADO`, CORS |

#### 3.5.12 Publicar_Calendario_Regata
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/publicar-calendario-regata`
* **Activación**: Automático — Publica una nueva regata en el calendario. Calcula automáticamente la Temporada correspondiente según el rango de fechas `[Fecha_Inicio, Fecha_Fin]` de las temporadas en Airtable.
* **Body recibido**: `{ nombre_corto, fecha, lugar }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe: `nombre_corto`, `fecha`, `lugar` |
| `Valida_Calendario` | Code JS | Valida que `nombre_corto`, `fecha` y `lugar` no estén vacíos |
| `IF_Datos_Validos` | IF | `valido === true` |
| `Respond_Error_Validacion` | Respond to Webhook | 400, `DATOS_INVALIDOS`, CORS |
| `Busca_Temporada_Por_Fecha` | Airtable Search | Busca en `Temporadas` la fila cuyo rango `[Fecha_Inicio, Fecha_Fin]` contiene la fecha de la regata (`AND(NOT(IS_AFTER({Fecha_Inicio}, fecha)), NOT(IS_BEFORE({Fecha_Fin}, fecha)))`). Always Output Data: ON |
| `Code_Verifica_Temporada` | Code JS | Filtra item vacío (`guard x.json.id`), marca `temporada_encontrada: true/false` y guarda `temporada_id` |
| `IF_Temporada_Encontrada` | IF | `temporada_encontrada === true` |
| `Respond_Error_Temporada` | Respond to Webhook | 404, `TEMPORADA_NO_ENCONTRADA`, CORS |
| `Crea_Calendario` | Airtable Create | Crea el registro en `Calendario_Regatas`: `Nombre_Corto`, `Fecha`, `Lugar`, `Temporada` (linked array) |
| `Respond_OK` | Respond to Webhook | 200, `CALENDARIO_PUBLICADO`, CORS |

#### 3.5.13 Editar_Calendario_Regata
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/editar-calendario-regata`
* **Activación**: Automático — Edita una regata existente identificada por `id_calendario` (campo Formula `ID_Calendario`). Recalcula siempre la Temporada vinculada según la nueva fecha para mantener coherencia temporal global.
* **Body recibido**: `{ id_calendario, nombre_corto, fecha, lugar }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe: `id_calendario`, `nombre_corto`, `fecha`, `lugar` |
| `Valida_Editar_Calendario` | Code JS | Valida los 4 campos no vacíos |
| `IF_Datos_Validos` | IF | `valido === true` |
| `Respond_Error_Validacion` | Respond to Webhook | 400, `DATOS_INVALIDOS`, CORS |
| `Busca_Calendario_Por_ID` | Airtable Search | Busca en `Calendario_Regatas` por `{ID_Calendario} = id_calendario`. Always Output Data: ON |
| `Code_Verifica_Calendario_Encontrado` | Code JS | Filtra item vacío, marca `calendario_encontrado` y guarda `record_id` |
| `IF_Calendario_Encontrado` | IF | `calendario_encontrado === true` |
| `Respond_Error_No_Encontrado` | Respond to Webhook | 404, `CALENDARIO_NO_ENCONTRADO`, CORS |
| `Busca_Temporada_Por_Fecha` | Airtable Search | Busca temporada correspondiente a la nueva fecha (`[Fecha_Inicio, Fecha_Fin]`). Always Output Data: ON |
| `Code_Verifica_Temporada` | Code JS | Filtra item vacío, marca `temporada_encontrada` y guarda `temporada_id`, arrastrando `record_id` |
| `IF_Temporada_Encontrada` | IF | `temporada_encontrada === true` |
| `Respond_Error_Temporada` | Respond to Webhook | 404, `TEMPORADA_NO_ENCONTRADA`, CORS |
| `Edita_Calendario` | Airtable Update | Columns to match: `id`. Actualiza `Nombre_Corto`, `Fecha`, `Lugar`, `Temporada` (linked). `id = record_id`. |
| `Respond_OK` | Respond to Webhook | 200, `CALENDARIO_ACTUALIZADO`, CORS |

#### 3.5.14 Borrar_Calendario_Regata
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/borrar-calendario-regata`
* **Activación**: Automático — Borrado real de una regata del calendario con borrado en cascada de sus confirmaciones asociadas en `Asistencia_Regatas`.
* **Body recibido**: `{ id_calendario }`

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Webhook` | Webhook POST | Recibe: `id_calendario` |
| `Valida_Id_Calendario` | Code JS | Valida `id_calendario` no vacío |
| `IF_Id_Valido` | IF | `valido === true` |
| `Respond_Error_Validacion` | Respond to Webhook | 400, `ID_INVALIDO`, CORS |
| `Busca_Calendario_Por_ID` | Airtable Search | Busca en `Calendario_Regatas` por `{ID_Calendario} = id_calendario`. Always Output Data: ON |
| `Code_Verifica_Calendario_Encontrado` | Code JS | Filtra item vacío, marca `calendario_encontrado` y guarda `record_id` |
| `IF_Calendario_Encontrado` | IF | `calendario_encontrado === true` |
| `Respond_Error_No_Encontrado` | Respond to Webhook | 404, `CALENDARIO_NO_ENCONTRADO`, CORS |
| `Busca_Asistencias_Huerfanas` | Airtable Search | Todas las filas de `Asistencia_Regatas` (`Return All: ON`). El filtrado real se realiza en memoria en el siguiente nodo. Execute Once + Always Output Data: ON |
| `Prepara_Borrado_Asistencias` | Code JS | Filtra items vacíos, prepara array de IDs a borrar (o `skip: true` si no hay ninguna) |
| `IF_Hay_Asistencias_Que_Borrar` | IF | Comprueba si hay registros de asistencia que borrar |
| `Borra_Asistencias_Huerfanas` | Airtable Delete | (Rama TRUE) Elimina cada fila de confirmación de asistencia asociada |
| `Borra_Calendario` | Airtable Delete | Elimina el registro de `Calendario_Regatas` (Execute Once: ON) |
| `Respond_OK` | Respond to Webhook | 200, `CALENDARIO_BORRADO`, CORS |

#### 3.5.15 Consulta_Pesos_Remero
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/consulta-pesos-remero`
* **Activación**: Automático — Al pulsar el botón/icono de gráfica de peso de un remero en `dashboard-entrenador.html` (y pestaña de equipo de `dashboard-admin.html`).
* **Body recibido**: `{ "plantilla_id": "<plantilla_id>" }` (identificador del remero en `Plantilla_Temporadas`).
* **Comportamiento y optimización en cliente**:
  * Sustituye la llamada completa anterior a `dashboard-remero`, optimizando drásticamente la latencia y consumo de datos al solicitar únicamente el historial de pesos del remero consultado.
  * Los datos complementarios del deportista (nombre completo, fotografía, altura, posición, etc.) se reutilizan directamente del objeto del remero ya disponible en la lista de la plantilla (`teamRemeros`).
  * **Caché de sesión en memoria** (`rowerWeightHistoryCache`): Almacena los resultados indexados por `plantilla_id` durante la sesión activa en el navegador, evitando llamadas de red redundantes si el entrenador reabre la gráfica del mismo deportista.
  * Mantiene intacta la visualización de la gráfica SVG, el estado de carga y el estado vacío para remeros sin registros de pesaje.
* **Respuestas esperadas y mapeo de errores**:
  * **200 OK**:
    ```json
    {
      "status": "ok",
      "historial_pesos": [
        { "fecha": "2026-09-26T09:25:38.058Z", "peso": 78.5, "notas": "" }
      ]
    }
    ```
    *(Array ordenado cronológicamente de forma ascendente. Si está vacío, la interfaz muestra el estado vacío informativo).*
  * **404 Not Found**: `{ "status": "error", "code": "PLANTILLA_NO_ENCONTRADA" }` -> Muestra el estado de error estándar (`PLANTILLA_NO_ENCONTRADA`) en la interfaz modal.

#### 3.5.16 Ranking_Ergometro (Ranking de Rendimiento)
* **Endpoint**: `POST https://aizburua.duckdns.org/webhook/ranking-ergometro` (workflow `Ranking_Ergometro` en n8n).
* **Activación**: Automático — Al inicializar el módulo de ranking de rendimiento en `dashboard-admin.html`, `dashboard-entrenador.html` y `dashboard-remero.html`, o de forma manual al pulsar el botón `[ACTUALIZAR]`.
* **Body recibido**: `{ "temporada": "2027" }` (o la temporada activa seleccionada; no envía datos personales ni credenciales).
* **Resolución dinámica de la temporada**:
  1. Selector de temporada activo en el dashboard (`#trainer-season-selector` / `#season-selector`) o variable en memoria (`selectedTrainerSeason` / `currentSeason`).
  2. Campo `temporada` del objeto en caché `trainerDataCache` / `dashboardData`.
  3. Fallback por defecto: Temporada deportiva activa `"2027"`.
* **Caché en cliente**: Almacena las sesiones en memoria de forma independiente por vista (`teamErgoSessionsRaw` con `teamErgoLastFetchedSeason` en la vista *Equipo* y `remeroTeamErgoSessionsRaw` con `remeroLastFetchedSeason` en la vista *Remero* / *Mis Datos*), evitando que el cambio de temporada entre pestañas se sobrescriba y protegiendo frente a respuestas tardías fuera de orden mediante secuencia de petición. Si una temporada responde `200 OK` con `sesiones: []`, se muestra el estado vacío real (`0 sesiones`), reservando `defaultErgometerSampleSessions` exclusivamente para fallback offline.
* **Payload de respuesta (JSON)**:
  ```json
  {
    "status": "ok",
    "temporada": "2027",
    "es_resumen": false,
    "sesiones": [
      {
        "plantilla_id": "recPxOkdcjeU7VVx2",
        "remero_nombre": "TXEMA",
        "es_resumen": false,
        "sesiones": 1,
        "fecha": "2026-10-28",
        "tipo_prueba": "Entrenamiento",
        "tipo_banco": "Movil",
        "tiempo_total": "14:00",
        "metros_totales": 3359,
        "watts_medios": 176,
        "paladas_medias": 24,
        "peso": 72.4,
        "ratio_potencia_peso": 2.43
      }
    ]
  }
  ```
  *(En temporadas cerradas, `es_resumen: true` indica resúmenes mensuales con mejores marcas por mes, campo `mes: "YYYY-MM"`, `sesiones` agregadas, campo opcional `eficiencia_wpal` usado directamente en eficiencia `W/pal` cuando es numérico, `peso` mostrado bajo `W/kg` en el ranking técnico —o `"—"` si es `0` o falta— y `ratio_potencia_peso` nullable).*

---

### 3.6 Flujos Automáticos (Tareas Programadas)

#### 3.6.1 Recordatorio_Peso
* **Tipo**: Schedule Trigger
* **Frecuencia**: Todos los días a las 9:00 AM (`Europe/Madrid`)
* **Objetivo**: Detecta remeros activos que llevan más de 25 días sin registrar su peso corporal en `Plantilla_Temporadas` y les envía un correo electrónico recordatorio.

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Schedule` | Schedule Trigger | Se ejecuta diariamente a las 9:00 AM |
| `Busca_Remeros_Inactivos` | Airtable Search | Busca en `Plantilla_Temporadas` con fórmula `=AND({Alerta_Inactividad}>=25, {Estado_Temporada}="Abierta", {Estado_Ficha}="Activo")` |
| `IF_Hay_Inactivos` | IF | Verifica si la búsqueda devolvió remeros inactivos |
| `Busca_Remeros_Master` | Airtable Search | Carga tabla maestra `Remeros` para obtener nombres y correos (Execute Once) |
| `Code_Cruce_Emails` | Code JS | Cruza en memoria las fichas inactivas con la tabla `Remeros` por ID de remero. Devuelve lista de `{ email, nombre, diasSinPesar }`. |
| `Loop` | Loop | Itera uno a uno sobre los remeros a notificar |
| `Envia_Email_Recordatorio` | Gmail | Envía correo HTML bilingüe oficial con enlace directo a `login.html` |
| `Wait` | Wait | Espera defensiva de 5 segundos entre envíos de correo para evitar rate limits |

#### 3.6.2 Recordatorio_Asistencia
* **Tipo**: Schedule Trigger
* **Frecuencia**: Todos los días a las 9:00 AM (`Europe/Madrid`)
* **Objetivo**: Busca remeros que no han confirmado su asistencia a regatas oficiales programadas en los próximos 7-10 días.

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Schedule` | Schedule Trigger | Se ejecuta diariamente a las 9:00 AM |
| `Busca_Regatas_Proximas` | Airtable Search | Busca en `Calendario_Regatas` regatas entre HOY y HOY+10 días |
| `IF_Hay_Regatas` | IF | Si no hay competiciones próximas -> finaliza ejecución |
| `Busca_Plantilla_Equipo` | Airtable Search | Carga toda `Plantilla_Temporadas` (Execute Once) |
| `Busca_Asistencias` | Airtable Search | Carga toda `Asistencia_Regatas` (Execute Once) |
| `Busca_Remeros` | Airtable Search | Carga todos los remeros maestros (Execute Once) |
| `Code_Filtra_Sin_Confirmar` | Code JS | Para cada regata próxima y cada remero de la temporada: verifica si ya confirmó. Devuelve lista `{ email, nombre, nombreRegata, fechaRegata }` de los pendientes. |
| `Loop` | Loop | Itera uno a uno sobre los destinatarios |
| `Envia_Recordatorio` | Gmail | Envía correo HTML bilingüe EU/ES con llamada a la acción hacia `login.html` |
| `Wait` | Wait | Pausa de 5 segundos entre correos |

#### 3.6.3 Recordatorio_Asistencia_Entrenamientos
* **Tipo**: Schedule Trigger
* **Frecuencia**: Todos los días a las 9:00 AM (`Europe/Madrid`)
* **Objetivo**: Notifica diariamente a los deportistas que no han respondido a convocatorias de entrenamientos en los próximos 7 días.

| Nodo | Tipo | Acción |
| :--- | :--- | :--- |
| `Schedule` | Schedule Trigger | Se ejecuta diariamente a las 9:00 AM |
| `Busca_Entrenamientos_Proximas` | Airtable Search | Busca en `Entrenamientos` sesiones entre HOY y HOY+7 días con `Activo="Si"` |
| `IF_Hay_Entrenamiento` | IF | Si no hay entrenamientos programados -> fin |
| `Busca_Plantilla_Equipo_Actual` | Airtable Search | Carga `Plantilla_Temporadas` con filtro `=AND({Estado_Temporada}="Abierta", {Estado_Ficha}="Activo")` |
| `Busca_Asistencias_Entrenamientos` | Airtable Search | Carga `Asistencia_Entrenamientos` (Execute Once) |
| `Busca_Remeros` | Airtable Search | Carga todos los remeros maestros (Execute Once) |
| `Code_Filtra_Sin_Confirmar_Entrenamiento` | Code JS | Filtra en memoria los remeros que no han emitido respuesta para cada sesión. Devuelve `{ email, nombre, nombreEntrenamiento, fechaEntrenamiento }`. |
| `Loop` | Loop | Procesa los envíos de forma secuencial |
| `Envia_Recordatorio` | Gmail | Envía email HTML bilingüe oficial |
| `Wait` | Wait | Pausa de seguridad de 5 segundos |

---

## 🚣 4. Desarrollo Web, Simulador y Scores en Tiempo Real

### 4.1 Cálculo Dinámico de Scores en el Simulador de Bancadas
El Simulador de Tripulaciones en `dashboard-entrenador.html` y `dashboard-admin.html` evalúa en tiempo real cuatro pilares fundamentales para optimizar el rendimiento del bote:

1. **Pilar A (Neurológico / Trayectoria)**: Guardado en Airtable en `Score_Pilar_A` (Máx 70 pts = Años remando hasta 30 + Nivel Técnico hasta 20 + Calidad Entrenamiento hasta 20). Se lee directamente de la base de datos.
2. **Pilar B (Biomecánico por Puesto)**: Guardado por bancada en Airtable (`Bio_Proa`, `Bio_B1_Marca`, `Bio_B2_Contramarca`, `Bio_B3B4B5_Motor`, `Bio_B6_Cobres`, `Bio_Patron`). Al situar al remero en una posición de la trainera —y al ejecutar la auto-alineación Top 14—, el simulador calcula y muestra la puntuación combinada **`Pilar A + BIO`** (`A+BIO`) específica de esa bancada, y al pasar el ratón por las tarjetas de **Remeros Disponibles** despliega una leyenda flotante con los puntos totales (`Pilar A + BIO`) desglosados para cada posición.
3. **Pilar C (Hándicap por Edad)**: Dinámico. Calculado en JavaScript en el navegador en función de la media de edad exacta de los 14 tripulantes seleccionados en la trainera.
4. **Pilar D (Trimado y Distribución de Pesos)**: Dinámico. Calculado en JavaScript en tiempo real comparando el peso acumulado en la banda de Babor frente a la banda de Estribor para minimizar inercias laterales y optimizar el asiento del bote.
* **Score Total de Trainera**: Suma ponderada de los 4 pilares calculada instantáneamente al arrastrar o cambiar remeros de posición.

### 4.2 Seguridad, Cifrado de Contraseñas y Autenticación Bearer
* Para garantizar que las contraseñas nunca viajen en texto claro a través de la red, el hashing se realiza **en el lado del cliente (en el navegador)** utilizando el email como *salt* único:
  ```javascript
  const passwordHash = btoa(unescape(encodeURIComponent(password + email)));
  ```
* La API key de Airtable nunca se expone en el frontend; todas las operaciones de escritura y consultas complejas se realizan a través de los webhooks de n8n con cabeceras CORS controladas.
* **Autenticación por Token (`Authorization: Bearer <token>`) mediante `assets/auth-webhook.js`**:
  - **Almacenamiento**: Tras una respuesta `LOGIN_OK` del webhook `/webhook/login`, `index.html` y `login.html` guardan `data.token` en `sessionStorage` (`token`), compartiendo exactamente el mismo ciclo de vida que `rol`, `email`, `remero_record_id`, `usuario_id`, `nombre` y `foto_url`.
  - **Inyección Centralizada y Alcance Estricto**: El helper compartido `buildWebhookAuthHeaders()` y el wrapper de `window.fetch` adjuntan automáticamente la cabecera `Authorization: Bearer <token>` únicamente a las peticiones cuyo origen sea `https://aizburua.duckdns.org` y cuya ruta comience por `/webhook/`, **excluyendo siempre** `/webhook/login` y cualquier otra URL externa o ajena a los webhooks de n8n. No se alteran URLs, cuerpos de petición ni el manejo habitual de respuestas/errores.
  - **Control de Sesión Caducada (`401` / `403`)**: Si cualquier webhook protegido responde con estado HTTP `401` o `403`, el cliente limpia por completo `sessionStorage` (incluido `token`), redirige a `login.html` y muestra el mensaje `"Tu sesión ha caducado. Vuelve a entrar."` en `#error-message` (en modo `Supervisor`, los `403` dejan continuar la respuesta para que la pantalla muestre el error genérico sin cerrar la sesión).
  - **Cierre de Sesión y Suplantación Admin**: La función `logout()` en `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html` invoca `clearAuthSession()` para eliminar explícitamente `token` y vaciar `sessionStorage`. Durante la suplantación de administrador (`admin_impersonator_backup`), `token` se preserva y restaura de forma segura.
  - **Validación de Sesiones Heredadas al Arranque**: Al cargar `DOMContentLoaded` (`handleLegacySessionOnStartup()`), si la aplicación detecta una sesión previa almacenada sin `token` (creada antes de esta actualización), la trata como caducada, limpia `sessionStorage`, redirige a `login.html` y muestra `"Tu sesión ha caducado. Vuelve a entrar."`.

---

## 🖼️ 5. Gestión de Fotos e Informes Técnicos

### 5.1 Estructura de Fotos de Remeros
* Ruta: `/remeros/AÑO/NOMBRE.jpg` (ej. `/remeros/2026/CLAUDIO.jpg`).
* Convención de nombres: En mayúsculas y sin espacios (ej. `MAITE_ZARRA.jpg`).

### 5.2 Informes Oficiales de Regata
* **Informe de Regata**: `/public/informes/AÑO/Informe_Aizburua_NOMBRE.html` (ej. `Informe_Aizburua_Plentzia.html`).
* **Comparativa de Optimización**: `/public/informes/AÑO/Comparativa_Optimizacion_NOMBRE.html` (ej. `Comparativa_Optimizacion_Plentzia.html`).

---

## 🔄 6. Protocolo de Cambio de Temporada

Cuando finalice el ciclo deportivo actual y dé comienzo la nueva campaña, la base de datos se actualizará siguiendo este estricto protocolo de tres fases:

### 6.1 Fase 1: Cierre de la Temporada Anterior
1. **Acceder a `Plantilla_Temporadas`**: Entra en la tabla `Plantilla_Temporadas` correspondiente al año que termina.
2. **Congelar puntuaciones y veteranía**: Para cada ficha de esa temporada, copia el valor actual de `Puntos_Anios` al campo `Puntos_Anios_Congelado`, y el valor actual de `Remando_Total_Lookup` al campo `Remando_Total_Congelado`.
   > ⚠️ **Crítico**: Este paso debe hacerse **ANTES** de abrir la nueva temporada, mientras la ficha sigue *"Abierta"* y el valor todavía es el correcto para ese año.
3. **Cerrar estado de temporada**: Selecciona la columna `Estado_Temporada` para todos los integrantes de esa temporada y cambia el estado de `"Abierta"` a `"Cerrado"`. Este es el campo que marca si la ficha pertenece a la temporada activa o al histórico (no confundir con `Estado_Ficha`, que indica si el remero sigue dado de alta o activo/lesionado/baja en el club).
4. **Efecto del sistema e integridad de recordatorios**:
   - Al haber copiado previamente `Puntos_Anios` y `Remando_Total_Lookup` a sus campos `_Congelado`, esos valores quedan fijados para siempre en la ficha de esta temporada, inmunes a las renovaciones de años futuros.
   - **Nota sobre flujos automáticos**: Cambiar `Estado_Temporada` a `"Cerrado"` no detiene por sí solo los correos de recordatorio de peso si el flujo no estuviera filtrado — por ello, el flujo n8n `Recordatorio_Peso` filtra explícitamente por `{Estado_Temporada} = "Abierta"` y `{Estado_Ficha} = "Activo"` en su búsqueda de remeros inactivos, evitando avisar sobre fichas ya cerradas o deportistas de baja.

---

### 6.2 Fase 2: Apertura del Nuevo Año Deportivo
1. **Acceder a `Temporadas`**: Dirígete a la tabla `Temporadas`.
2. **Crear nueva temporada**: Crea una fila nueva introduciendo el año entrante en la columna `Nombre_Temporada` (ej. `2027`).
3. **Configurar fechas y estado**: Configura sus respectivas fechas de inicio y fin (ej. *Fecha de inicio:* `01/10/2026` - *Fecha de fin:* `31/07/2027`) y marca su `Estado` en `"Activa"`.

---

### 6.3 Fase 3: Gestión de Altas, Bajas y Renovaciones

#### A. Para dar de ALTA a un remero completamente NUEVO en el club:
1. Ve primero a la tabla maestra `Remeros` y añade su nombre y datos personales (nombre siempre en mayúsculas).
2. Pon su fecha de alta y deja su campo `Anios_Previos` en `0` (salvo que traiga experiencia externa previa verificada en otros clubes).
3. Ve a la tabla `Plantilla_Temporadas`, crea una línea nueva, selecciona su nombre recién creado en la columna `Remero` y el nuevo año (ej. `2027`) en la columna `Temporada`.
4. Rellena el campo `ID_Unico` con el formato `NOMBRE - Temp. 2027` (ej. `MIKEL - Temp. 2027`).
5. Por último, pon su `Estado_Temporada` en `"Abierta"` y su `Estado_Ficha` en `"Activo"`. Su contador de veteranía empezará a computar correctamente.

#### B. Para RENOVACIONES (Remeros que continúan este año):
1. **No toques nada en la tabla maestra `Remeros`**.
2. Ve directamente a la tabla `Plantilla_Temporadas` y crea una fila para este año.
3. Vincula su registro de remero existente en la columna `Remero` con el nuevo año (`2027`) en la columna `Temporada`.
4. Configura su `Estado_Temporada` en `"Abierta"` y `Estado_Ficha` en `"Activo"`.
5. **Rellena también a mano el campo `ID_Unico` con el formato `NOMBRE - Temp. AÑO`** (igual que `ID_Plantilla`, ej. `CLAUDIO - Temp. 2027`) — es un campo de texto libre editable, no se actualiza solo, y todos los flujos n8n y cruces dependen de que esté exactamente bien escrito.
6. En cuanto exista esta nueva ficha vinculada, `Contador_Temporadas` (en la tabla maestra `Remeros`) subirá en `+1` automáticamente, y con ello `Remando_Total`.

#### C. Para deportistas que causan BAJA (No reman la nueva temporada):
1. **No debes borrar su ficha de la tabla `Remeros` ni hacer modificaciones en sus registros pasados**.
2. Simplemente, al confeccionar la lista de la nueva temporada en la tabla `Plantilla_Temporadas`, **no crees ninguna fila para él en el nuevo año**.
3. Al no crearse ninguna ficha nueva, `Contador_Temporadas` (que cuenta automáticamente las fichas vinculadas a ese remero) deja de subir para siempre, y su `Remando_Total` queda fijado en su valor histórico real de forma natural. Sus datos, marcas y participaciones se conservarán para siempre en el archivo histórico del club de forma limpia.

---

## 🔑 7. Credenciales y Configuración del Sistema

| Servicio | Identificador / Credencial | Notas |
| :--- | :--- | :--- |
| **n8n Instance** | `https://aizburua.duckdns.org` | Self-hosted, v2.19.4 |
| **Airtable Base** | `appjGIh7zfanBTTSs` | Base: *Rendimiento Remeros* |
| **Airtable Token** | `d9KfAlvFBgrq4Dd7` | Credencial: `Ramon_Aizburua` |
| **Google Drive** | `oIR7VB0YBqttwh4n` | Credencial: `Ramon_Drive` |
| **Gmail** | `Gmail_Ramon` | Envío de correos y recordatorios |
| **JSON Plantilla Remeros** | `1rjibNrLPNQFvBYRfHd4gKbwjOQqPZ2A5` | Drive ID — `plantilla_remeros.json` |
| **JSON Histórico Regatas** | `1rxbA0b3nCxR3oZ4LXLZl1B-_wS_6FVQ8` | Drive ID — `historico-regatas.json` |
| **JSON Scorings Base** | `10Rh3XdqfUalYIdC7xC7gxwn8nJf6f1yI` | Drive ID — `scorings_base_remeros.json` |

* **Formato de Fechas n8n/Airtable**: `$now.setZone('Europe/Madrid').toFormat('yyyy-MM-dd HH:mm:ss')`
* **Formato de Linked Records en n8n**: Siempre pasar en array: `{{ [recordId] }}`
* **Algoritmo de Hash**: `btoa(unescape(encodeURIComponent(password + email)))`

---

## 📈 8. Últimas Mejoras y Actualizaciones Visuales

* **Versión V2.14.0 - Resumen Compacto de Recuentos de Asistencia en Portal de Remer@s (Solo Números)**:
  - **Línea de Resumen por Sesión y Regata (`dashboard-remero.html`)**:
    - Calculada en memoria únicamente a partir de los campos aditivos ya presentes en la respuesta de `/webhook/dashboard-remero` (`companeros[]`, `entrenamientos[].asistencias[]` y `calendario[].asistencias[]`), sin peticiones nuevas ni recargas y sin cambios en webhooks existentes.
    - Activo para todos los roles con acceso a `dashboard-remero.html` (`Admin`, `Supervisor y Remero`, `Remero`, `Entrenador y Remero` y `Admin_Demo`), usando `textContent` estrictamente (sin `innerHTML`).
    - Muestra **únicamente los recuentos** (sin botón `¿Quién?` ni listado desplegable de nombres): en entrenamientos futuros `X Si · Y Otro horario · Z No · W sin confirmar`; en regatas futuras sin `Otro horario`; en regatas pasadas (`es_futura: false`) sin `sin confirmar`. Cada separador `·` se mantiene unido a su segmento (`whitespace-nowrap`) para evitar puntos sueltos al saltar de línea en móvil.
    - Regla de `sin confirmar`: cuenta exclusivamente remeros de `companeros[]` sin respuesta en `asistencias[]` cuyo `estado_ficha` sea `"Activo"` (vacío o ausente equivale a `"Activo"`). Los remeros con `estado_ficha` `"Lesionado"` o `"Baja"` nunca suman como pendientes, aunque sus respuestas sí se contabilizan normalmente si contestaron.
    - Si `companeros[]` falta o está vacío, o si el elemento no incluye `asistencias[]`, se omite el nuevo bloque y se mantiene la leyenda previa como respaldo.
    - **Actualización en Memoria al Confirmar**: `confirmCalendarAsistencia` y `confirmTrainingAsistencia` actualizan la entrada propia en `asistencias[]` mediante `upsertOwnRosterAttendance`, refrescando los contadores al instante tras confirmar asistencia.
  - **Consistencia de Enmascarado en Modo Demo (`assets/auth-webhook.js`)**:
    - Añadidas `'companeros[].nombre'` y `'calendario[].asistencias[].nombre'` a `DEMO_MASK_PATHS` (junto a `'entrenamientos[].asistencias[].nombre'`, ya existente) para garantizar consistencia total de identidades ficticias en `Admin_Demo`.
  - **Sincronización Universal de Versión `V2.14.0`**:
    - Actualizado el indicador de versión a `V2.14.0` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).

* **Versión V2.13.0 - Nuevo Rol `Admin_Demo` (Modo Demo con Enmascarado PII y Escrituras Simuladas)**:
  - **Capa Central de Modo Demo (`assets/auth-webhook.js`)**:
    - Incorporados el helper único **`isDemo()`** (`rol === "Admin_Demo"`), las constantes **`DEMO_ROLE`**, **`DEMO_USER_DISPLAY_NAME`** (`"Demo Admin"`), **`DEMO_USER_EMAIL`** (`"demo.admin@example.com"`), **`DEMO_LOGO_URL`** (logo oficial del club) y la lista única **`DEMO_MASK_PATHS`** con todas las rutas JSON personales (sin alterar nunca nombres de eventos como `regatas[].nombre`, `regatas[].nombre_corto`, `calendario[].nombre_corto`, `entrenamientos[].nombre` o `avisos[].titulo`).
    - **`demoMask(json)`**: se ejecuta automáticamente tras parsear las respuestas de los **5 endpoints READ** (`dashboard-entrenador`, `dashboard-remero`, `ranking-ergometro`, `consulta-pesos-remero`, `consulta-ergometro-remero`) antes de renderizar. Sustituye nombres con un catálogo de **45 nombres × 45 apellidos** vascos/españoles (hash FNV-1a estable, unicidad garantizada y consistencia global entre tablas, matrices, rankings, gráficos, alineaciones y autores), correos/usuarios por `<nombre>.<apellido>@example.com` (minúsculas, sin tildes) y cualquier foto (`foto_url`, `avatar_url`) por `DEMO_LOGO_URL` antes de asignarse a ningún `<img src>`.
    - **Simulación de Escrituras (20 endpoints WRITE)**: en modo demo, `window.fetch` nunca envía peticiones de escritura al backend (evitando errores `403`); resuelve tras ~`400 ms` con `{ status: "ok", ok: true, code: "OK", demo: true, message: "OK (modo demo)" }` para ejecutar la respuesta de éxito habitual en la interfaz.
    - **Insignia Fija de Modo Demo**: `renderDemoModeBanner()` inyecta con `textContent` un badge discreto fijo en esquina inferior izquierda (`"DEMO MODE - fictitious data"`) visible únicamente cuando `isDemo()` es verdadero.
  - **Enrutamiento y Permisos (`login.html`, `index.html`, `dashboard-admin.html`, `dashboard-entrenador.html`, `dashboard-remero.html`)**:
    - `login.html` e `index.html`: normalización exacta de `admin_demo` → `Admin_Demo`, establecimiento de identidad `"Demo Admin"` / `"demo.admin@example.com"` / `DEMO_LOGO_URL`, omisión de escritura en `localStorage` (`last_access_*`) y redirección a `dashboard-admin.html`.
    - `dashboard-admin.html`, `dashboard-entrenador.html` (`getRoleFlags()` → `isAdmin = true`) y `dashboard-remero.html` (`allowedRowerRoles`, `#admin-nav-link`, `#role-tab-switcher`, `#tab-link-admin`): `Admin_Demo` obtiene exactamente la misma visibilidad y navegación que `Admin`, sin alterar el resto de roles ni el modo solo lectura de `Supervisor`.
  - **Protección de Fallbacks, Caché Local y Actualizaciones en Memoria (`dashboard-admin.html`, `dashboard-entrenador.html`, `dashboard-remero.html`)**:
    - `formatFotoUrl()` devuelve siempre `DEMO_LOGO_URL` en modo demo y se sustituyó el `src="/remeros/CLAUDIO.jpg"` inicial estático en `dashboard-remero.html` por el logo del club para impedir solicitudes de red a fotos reales.
    - `getRowerDisplayName()` omite `ROWER_NICKNAMES` en modo demo para no alterar nombres inventados.
    - Enmascarado de `defaultErgometerSampleSessions` y del fallback de Mundaka (`'IÑAKI'`) en los tres dashboards, lectura enmascarada de `localStorage` (`cached_dashboard_*`) y omisión de guardado en cachés reales durante sesiones demo.
    - Sustituidas las recargas posteriores a escritura (`loadTrainerDashboardData()` / `loadRowerDashboardData()` / `loadDashboardDataSilently()`) por actualizaciones en memoria en comunicados, entrenamientos (crear/editar/borrar/lotes), calendario (crear/editar/borrar), métricas técnicas, peso, ergómetro y `alta-remero`. Las acciones de confirmación de asistencia, `cambio-password`, `bancada`, `bloquear-usuario` y `desbloquear-usuario` mantienen su feedback visual de éxito habitual sin sincronizar con el servidor.
    - Identidad visible en cabeceras/menús (`#user-display-email`, `#trainer-welcome-name`, `#welcome-name`) escrita siempre con `textContent` como `"Demo Admin"` / `"demo.admin@example.com"`.
  - **Sincronización Universal de Versión `V2.13.0`**:
    - Actualizado el indicador de versión a `V2.13.0` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).

* **Versión V2.12.0 - Gestión de `estado_ficha` (`Lesionado` / `Baja`), Simulador y Ordenación por Apodo**:
  - **Exclusión de `Lesionado` / `Baja` en Pendientes (`dashboard-entrenador.html`, `dashboard-admin.html`)**:
    - Incorporados los helpers `normalizeEstadoFicha`, `isEstadoFichaInactive`, `createEstadoFichaBadgeEl` y `applyEstadoFichaBadges`, tratando cualquier valor vacío o ausente de `equipo[].estado_ficha` como `"Activo"`.
    - En **Entrenamientos** (`renderTrainerEntrenamientos`), los remeros con `estado_ficha` `"Lesionado"` o `"Baja"` dejan de sumarse a `pendienteList`, al contador `? Sin responder` y al desplegable de pendientes; si responden (`Sí`, `Otro horario` o `No`), su respuesta sigue mostrándose con normalidad.
    - En la **Matriz de Asistencia a Regatas** (`renderTrainerAttendanceTable`), los remeros `"Lesionado"` o `"Baja"` permanecen visibles con fila atenuada (`opacity-60`), etiqueta discreta escrita con `textContent` (`Lesionado` en ámbar / `Baja` en rojo) y guion neutro **`-`** en lugar de `help_outline` (`Pendiente`) cuando no han respondido (manteniendo check/cancel si respondieron y el denominador `totalRowers` del pie sin alterar).
    - En la tabla de **Métricas / Equipo** (`renderTrainerRankingTable`), los remeros `"Lesionado"` o `"Baja"` permanecen visibles con fila atenuada (`opacity-60`) y etiqueta discreta renderizada con `textContent` (sin alterar KPIs ni permisos de solo lectura de `Supervisor`).
  - **Integración en Simulador de Bancadas (`dashboard-entrenador.html`, `dashboard-admin.html`)**:
    - Los remeros `"Lesionado"` o `"Baja"` siguen visibles en **`Plantilla completa`** (y si se colocan manualmente en una bancada), pero aparecen atenuados (`opacity-60`) y marcados con su etiqueta `Lesionado` / `Baja` mediante `textContent` tanto en la lista de disponibles (`renderSimulatorAvailableRoster`) como en las tarjetas de bancada (`renderSimulatorBoards`).
    - Excluidos automáticamente en `autoAlignConfirmedCrew()` para que el auto-alineado **Top 14** nunca asigne por error a un remero lesionado o de baja.
  - **Ordenación Alfabética por Apodo / Nombre Visible (`dashboard-entrenador.html`, `dashboard-admin.html`)**:
    - Estandarizada la ordenación alfabética usando `getRowerDisplayName()` (en lugar de `nombre` crudo) en `renderTrainerRankingTable`, `renderTrainerWeightTable`, `renderTrainerAttendanceTable`, listas de `renderTrainerEntrenamientos` (`siList`, `otroHorarioList`, `noList`, `pendienteList`) y `renderSimulatorBoards` (`availableRowers`), de modo que los remeros con apodo aparezcan en su posición visible correcta.
  - **Sincronización Universal de Versión `V2.12.0`**:
    - Actualizado el indicador de versión a `V2.12.0` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).

* **Versión V2.11.0 - Selector Visual de Banco y Desglose Gráfico de Intervalos (`p/m`) en Ergómetro**:
  - **Selector Visual Obligatorio de Tipo de Banco (`dashboard-remero.html`, `dashboard-entrenador.html`, `dashboard-admin.html`)**:
    - Sustituido el desplegable `<select>` con `Fijo` preseleccionado por dos tarjetas gráficas amplias (`role="radiogroup"`) con ilustraciones SVG a medida, bilingües ES/EU y navegación por teclado (flechas izquierda/derecha): **Banco Móvil** a la izquierda en verde esmeralda (asiento deslizante con flechas) y **Banco Fijo** a la derecha en ámbar (asiento anclado).
    - El modal se abre y se reinicia siempre sin ninguna opción preseleccionada, eliminando el fallback automático a `'Fijo'` y bloqueando el envío con aviso inline bilingüe y resaltado visual si falta elegir el banco.
    - Conservado el `<input type="hidden" id="erg-form-banco">` y los valores exactos `'Fijo'` / `'Movil'` sin cambios en URLs ni payloads de n8n.
  - **Paladas (`p/m`) en Desglose por Intervalos y Tooltip de Evolución (`dashboard-entrenador.html`, `dashboard-admin.html`)**:
    - Añadido el dato de paladas por intervalo (`inv.paladas`, fallback a `inv.paladas_medias`) entre los watts y el ratio `W/kg` en cada fila de **Desglose por intervalos** (con `tabular-nums`), y añadido `paladas_medias` al tooltip interactivo de la gráfica de evolución temporal.
    - Estandarizada la unidad de cadencia de `s/m` a **`p/m`** (paladas/minuto) en resúmenes de sesión, filas de intervalos y tooltips.
  - **Unificación Visual de Intervalos en *Mis Sesiones Ergo* (`dashboard-remero.html`, `dashboard-entrenador.html`, `dashboard-admin.html`)**:
    - Reemplazada la tabla simple desplegable por el mismo formato visual con barras horizontales proporcionales a `maxWatts`, tiempo, metros, watts, paladas (`p/m`) y ratio `W/kg` en verde esmeralda, cubriendo todos los roles (`Remero`, `Entrenador y Remero`, `Supervisor y Remero` y `Admin`) y manteniendo tipo, banco y peso aplicado en la cabecera.
  - **Sincronización Universal de Versión `V2.11.0`**:
    - Actualizado el indicador de versión a `V2.11.0` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).

* **Versión V2.10.1 - Visibilidad de Fotos en Tablas y Cambio de Contraseña en `Supervisor y Remero`**:
  - **Protección de Avatares y Compactación de Tablas (`dashboard-entrenador.html`, `dashboard-admin.html`)**:
    - Fijado ancho mínimo en la primera columna (`w-16 min-w-[64px] whitespace-nowrap`) y dimensiones protegidas en las fotos de remeros (`min-w-[40px] min-h-[40px] max-w-none shrink-0`) en las tablas de **Métricas**, **Estado Físico** y **Asistencia** para evitar que los avatares colapsen en resoluciones medias de escritorio.
    - Compactado el espaciado horizontal y tipografía de la tabla de 14 columnas de **Métricas** (`px-1.5 xl:px-2`, `text-[11px] xl:text-xs`) y de la barra superior de subsecciones en `dashboard-entrenador.html` para evitar recortes y barras de desplazamiento innecesarias.
  - **Cambio de Contraseña en `Supervisor y Remero` (`dashboard-entrenador.html`)**:
    - Ajustada la ocultación de `#dropdown-change-password-btn` / `#password-change-modal` y las guardas de `openPasswordChangeModal()` y `handlePasswordChangeSubmit()` para restringir el cambio de contraseña **únicamente** al rol `Supervisor` puro, manteniéndolo visible y operativo para `Supervisor y Remero`, `Entrenador`, `Entrenador y Remero` y `Admin`.
  - **Sincronización Universal de Versión `V2.10.1`**:
    - Actualizado el indicador de versión a `V2.10.1` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).

* **Versión V2.10.0 - Arquitectura de 6 Roles y Separación de Permisos Técnicos / Remer@**:
  - **Modelo de 6 Roles Exactos (`login.html`, `dashboard-entrenador.html`, `dashboard-remero.html`, `dashboard-admin.html`, `assets/auth-webhook.js`)**:
    - Soporte completo para `"Remero"`, `"Entrenador"`, `"Entrenador y Remero"`, `"Supervisor"`, `"Supervisor y Remero"` y `"Admin"`.
    - **`login.html`**: Normalización exacta de los 6 roles y redirección de `Entrenador`, `Entrenador y Remero`, `Supervisor` y `Supervisor y Remero` hacia `dashboard-entrenador.html`.
    - **`dashboard-remero.html`**: Redirección automática a `dashboard-entrenador.html` para `Entrenador` y `Supervisor` (sin bloque propio de remer@), redirección a `login.html` para roles no reconocidos y acceso al selector de *Dirección Técnica* para `Admin`, `Entrenador y Remero` y `Supervisor y Remero`.
    - **`dashboard-admin.html`**: Guarda ampliada para redirigir tanto a `Supervisor` como a `Supervisor y Remero` hacia `dashboard-entrenador.html` (sin cambios para `Admin`).
    - **`assets/auth-webhook.js`**: Tratamiento no destructivo de respuestas HTTP `403` ampliado a `Supervisor` y `Supervisor y Remero`; confirmada la inyección automática de `Authorization: Bearer <token>` en todos los webhooks protegidos (`/webhook/*` salvo `/webhook/login`).
  - **Flags Centralizados y Separación de Bloque Técnico / Bloque Remer@ (`dashboard-entrenador.html`)**:
    - Añadidos `getRoleFlags()`, `isSupervisorRole()`, `hasOwnRowerBlock()`, `getWebhookRoleLabel()`, `getOwnRowerRecordId()` y `showMissingRowerProfileMessage()`.
    - **`Entrenador`** pasa a mostrar únicamente el panel técnico con permisos de escritura completos, ocultando *Mis Datos* y sin invocar nunca `/webhook/dashboard-remero`.
    - **`Entrenador y Remero`** hereda el comportamiento previo completo (panel técnico con escritura + bloque propio de remer@).
    - **`Supervisor y Remero`** combina el panel técnico en solo lectura (con insignia `Supervisor - solo lectura`, controles de escritura ocultos y `nivel_tecnico` en texto plano) con el bloque propio *Mis Datos* plenamente operativo (asistencia, peso, entrenamientos y ergómetro).
    - Protección para roles combinados sin `remero_record_id`: no se invoca `/webhook/dashboard-remero` y se muestra un aviso bilingüe ES/EU en pantalla.
    - Los webhooks de escritura técnica (`publicar`/`editar`/`borrar` de avisos, entrenamientos y calendario) envían siempre `autor_rol` / `solicitante_rol` como `"Admin"` o `"Entrenador"` (nunca el texto combinado).
  - **Sincronización Universal de Versión `V2.10.0`**:
    - Actualizado el indicador de versión a `V2.10.0` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).

* **Versión V2.9.1 - Migración y Centralización de Dominio n8n (`https://aizburua.duckdns.org`)**:
  - **Migración y Centralización de Dominio n8n (`https://aizburua.duckdns.org`)**:
    - Actualizado el origen compartido `N8N_WEBHOOK_ORIGIN` en `assets/auth-webhook.js` a `https://aizburua.duckdns.org` (expuesto vía `window.N8N_WEBHOOK_ORIGIN` y `window.N8N_WEBHOOK_BASE_URL`).
    - Centralizadas todas las llamadas `fetch` y resolutores de rutas relativas de las 8 vistas HTML conectadas (`index.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `contacto.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`) para consumir `window.N8N_WEBHOOK_ORIGIN` con respaldo directo a `https://aizburua.duckdns.org`.
  - **Corrección de Registro de Peso (`dashboard-admin.html`, `dashboard-entrenador.html`, `dashboard-remero.html`)**:
    - Resuelta la temporada activa de forma robusta (`#season-selector` -> `selectedRowerSeason` -> `resolveRowerSeasonValue`), forzada la recarga sin caché tras guardar peso o ergómetro y mejorado el aviso inline en pantalla ante errores `404` / `PLANTILLA_NO_ENCONTRADA` (sustituyendo `alert()` en `dashboard-remero.html`).
  - **Sincronización Universal de Versión `V2.9.1`**:
    - Actualizado el indicador de versión a `V2.9.1` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).
  - **Punto de Restauración y Limpieza**:
    - Eliminado el respaldo más antiguo (`backups/punto_restauracion_2026-12-03_11-20_v2.8.0.tar.gz`) y generado el punto de restauración `backups/punto_restauracion_2026-12-18_09-15_v2.9.1.tar.gz`.

* **Versión V2.9.0 - Nuevo Rol `Supervisor` (Solo Lectura en Dirección Técnica)**:
  - **Enrutamiento y Guardas de Acceso por Rol (`login.html`, `dashboard-entrenador.html`, `dashboard-admin.html`, `dashboard-remero.html`)**:
    - Normalización y soporte del rol `"Supervisor"` (con `S` mayúscula) en `login.html`, redirigiendo hacia `dashboard-entrenador.html` y permitiendo el acceso aunque `remero_record_id` esté vacío.
    - Guardas de acceso en `dashboard-admin.html` y `dashboard-remero.html` que redirigen de inmediato a `dashboard-entrenador.html` cuando `rol === "Supervisor"` sin ejecutar el resto de la página.
    - `dashboard-entrenador.html` admite `Admin`, `Entrenador` y `Supervisor`, manteniendo intacto el comportamiento previo para el resto de roles.
  - **Modo Solo Lectura y Aislamiento de Datos Propios (`dashboard-entrenador.html`)**:
    - Añadido indicador bilingüe discreto en la cabecera (`#supervisor-readonly-badge`: `Supervisor - solo lectura` / `Ikuskatzailea - irakurtzeko soilik`) y ajuste de la tarjeta de bienvenida (`SUPERVISOR`).
    - Eliminación y bloqueo completo de la pestaña y widgets de datos propios (`#nav-btn-mis-datos`, `#btn-view-my-rower-profile-wrap`, `#tab-content-mis-datos`, `#btn-pending-tasks-bell`, `#pending-tasks-modal`, `#dropdown-change-password-btn`), sin realizar ninguna llamada a `/webhook/dashboard-remero`.
    - Conservadas todas las capacidades de consulta del equipo en modo lectura: vista `EQUIPO`, ficha de ergómetro (`consulta-ergometro-remero`), gráfica de pesos (`consulta-pesos-remero`), ranking de ergómetro, avisos activos, calendario de regatas, entrenamientos y selector de temporada.
    - Ocultación completa de todos los controles de creación, edición o borrado (avisos, calendario, entrenamientos y borrado por lotes, cambio de contraseña y barra de guardado de métricas), mostrando `nivel_tecnico` como texto plano sin `✎` y expandiendo las listas a ancho completo (`lg:col-span-12`).
    - Protección defensiva (`if (isSupervisorRole()) return;`) en todos los handlers JS de escritura y manejo no destructivo de respuestas HTTP `403` en `assets/auth-webhook.js` para mostrar mensajes de error genéricos sin cerrar la sesión.
  - **Compactación de Pie de Página (`ANCHOR™`) y Ajuste de Pantalla Completa**:
    - Reducida la altura vertical del pie de página unificado (`py-3`, logotipo `h-10`, tipografía y márgenes compactos en `ANCHOR™`, `PLATAFORMA DE GESTIÓN DEPORTIVA` y `Tecnología desarrollada por ANCHOR · V2.9.0`) en las 10 vistas HTML.
    - Ajustados el relleno de `<main>` (`pt-24 pb-6`) y los márgenes/espaciados internos de las tarjetas en `index.html`, `login.html`, `registro.html` y `solicitar-reset.html` para encajar la vista completa en una sola pantalla de escritorio sin desplazamiento vertical.
  - **Sincronización Universal de Versión `V2.9.0`**:
    - Actualizado el indicador de versión a `V2.9.0` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).
  - **Punto de Restauración y Limpieza**:
    - Eliminado el respaldo más antiguo (`backups/punto_restauracion_2026-11-20_08-52_v2.5.0.tar.gz`) y generado el nuevo punto de restauración completo de la versión `V2.9.0`: `backups/punto_restauracion_2026-12-17_12-59_v2.9.0.tar.gz`.

* **Versión V2.8.1 - Identidad de Plataforma `ANCHOR™` en Pie de Página Universal**:
  - **Marca Registrada y Estética del Bloque `ANCHOR™`**:
    - Incorporado el bloque tipográfico de marca **`ANCHOR™`** (`ANCHOR` en amarillo corporativo + superíndice `™` en rojo carmesí `#e6231e`), acompañado del subtítulo `PLATAFORMA DE GESTIÓN DEPORTIVA` y la firma `Tecnología desarrollada por ANCHOR` junto al indicador `V2.8.1` en tipografía tabular dentro del pie de página de las 10 vistas HTML.
    - Integrada traducción dinámica bilingüe `ES` / `EU` (`KIROL KUDEAKETA PLATAFORMA` / `ANCHORek garatutako teknologia`) mediante `data-text-es` y `data-text-eu`, manteniendo `ANCHOR™` invariable y conservando intactas las cabeceras superiores de navegación.
  - **Sincronización Universal de Versión `V2.8.1`**:
    - Actualizado el indicador de versión a `V2.8.1` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).

* **Versión V2.8.0 - Simulador de Trainera con Puntuación Combinada `Pilar A + BIO` por Bancada y Leyenda Flotante por Posición**:
  - **Puntuación de Bancadas (`Pilar A + BIO`) en el Simulador (`dashboard-entrenador.html` y `dashboard-admin.html`)**:
    - Cada tarjeta de remero asignado a un puesto de la trainera calcula y muestra la suma **`Pilar A + BIO`** correspondiente a esa bancada (insignia `A+BIO`), manteniendo un tooltip nativo con el desglose exacto (`Pilar A (X) + BIO (Y) = Z`) y redondeo limpio a 1 decimal (`getSimulatorSeatScoreDetails` / `formatSimulatorScoreNum`).
    - Actualizado el algoritmo de **Auto-Alineación Top 14 (`autoAlignConfirmedCrew`)** para evaluar a cada candidato por `Pilar A + bioKey` específico del puesto (`bio_patron`, `bio_b1`, `bio_b2`, `bio_b3b4b5`, `bio_b6`, `bio_proa`), optimizando la asignación al rol y bancada reales.
  - **Leyenda Flotante de Puntuación por Posición en *Remeros Disponibles***:
    - Al pasar el ratón sobre cada tarjeta de `#simulator-available-rowers` se despliega un tooltip flotante anclado al `document.body` (`#sim-rower-score-tooltip`, evitando recortes de `overflow-y-auto` y ajustándose automáticamente dentro del viewport) con el nombre, posición, insignia `Pilar A` y una cuadrícula con los **puntos totales (`Pilar A + BIO`)** para las 6 posiciones en orden de popa a proa (**`Patrón`**, **`B1`**, **`B2`**, **`B3-B4-B5`**, **`B6`** y **`Proa`**).
    - Cada ficha muestra el desglose matemático (`pilarA + bio` o `pilarA - |bio|`) y resalta en verde esmeralda (`★`) la(s) posición(es) BIO más adecuada(s) aplicando las mismas reglas que la tabla de métricas (`Patrón` solo elegible para patrones, empates resaltados, sin resaltado si no hay valores positivos).
  - **Sincronización Universal de Versión `V2.8.0`**:
    - Actualizado el indicador de versión a `V2.8.0` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).
  - **Punto de Restauración y Limpieza**:
    - Eliminado el respaldo más antiguo (`backups/punto_restauracion_2026-11-13_09-05_v2.5.0.tar.gz`) y generado el nuevo punto de restauración completo de la versión `V2.8.0`: `backups/punto_restauracion_2026-12-03_11-20_v2.8.0.tar.gz`.

* **Versión V2.7.0 - Columnas Automáticas (`ENTRENAMIENTO` / `ERGÓMETRO [AUTO]`), Resaltado de Posición BIO Ideal, Desglose Pilar A (`>= 2027`), Identificación Exacta en Rankings, Filtro por Duración en Ergómetro y Baremos Veteranos (> 45 años)**:
  - **Columnas Automáticas de Solo Lectura en Tabla de Métricas del Equipo (`dashboard-entrenador.html` y `dashboard-admin.html`)**:
    - **`ENTRENAMIENTO` con badge `AUTO` (solo lectura)**: Eliminada la edición inline (`✎`) de `Calidad_Entrenamiento` en la tabla de métricas clave, marcando la columna con el distintivo `AUTO` para reflejar que la puntuación procede del cálculo automatizado.
    - **Nueva columna `ERGÓMETRO` con badge `AUTO` (solo lectura)**: Añadida inmediatamente a la derecha de `NIVEL TÉCNICO ✎` (conservando intacta la edición inline de `NIVEL TÉCNICO`). Muestra `nota_ergometro` como `X/10`, presenta `"Sin test"` en estilo de aviso ámbar tenue cuando `nota_ergometro === 0`, e incluye el tooltip nativo `"Último test: X.XX W/kg"` cuando `ratio_ultimo_test > 0` en temporadas abiertas (`es_resumen === false`).
    - **Resaltado de Posición Más Adecuada según BIO**: En `renderTrainerRankingTable()`, la(s) celda(s) BIO con mayor puntuación positiva (`> 0`) se destacan en verde esmeralda (`★`) junto con una línea compacta `★ Ideal: ...` / `★ Egokiena: ...` bajo `POSICIÓN`. Respeta tres reglas: `BIO PATRÓN` solo entra en la evaluación si `POSICIÓN === "Patrón"`, en caso de empate se resaltan todas las celdas empatadas, y si todas las puntuaciones son `<= 0` no se resalta nada.
    - **Reordenación de Columnas BIO (de popa a proa)**: Tanto la cabecera de la tabla de métricas como el orden de renderizado en `bioDefs` (`dashboard-entrenador.html` y `dashboard-admin.html`) pasan a mostrarse en el orden **`BIO PATRÓN`**, **`BIO B1`**, **`BIO B2`**, **`BIO B3-B4-B5`**, **`BIO B6`** y **`BIO PROA`**.
  - **Desglose de Nivel Técnico en Pilar A (`dashboard-remero.html` — *Mis Datos*)**:
    - Para temporadas **`>= 2027`**, el apartado de Nivel Técnico dentro del desglose de **Pilar A** muestra dos líneas independientes: `"Técnica en agua: X/10"` (`nivel_tecnico`) y `"Ergómetro: Y/10"` (`nota_ergometro`).
    - Si `nota_ergometro` es `0`, muestra junto a Ergómetro la indicación `"Sin test — haz un test de ergómetro para sumar hasta 10 puntos"`.
    - Para temporadas **anteriores a `2027`**, se conserva automáticamente la visualización clásica en una sola línea.
  - **Identificación Exacta del Remero Conectado (`isCurrentLoggedInRower` y `areNamesEqual`)**:
    - Corregida la coincidencia por subcadenas/primer nombre en los 3 dashboards para evitar falsos positivos en nombres que comparten prefijo (ej. `MAITE` vs `MAITE_ZARRA` o `ALBERTO` vs `ALBERTO_A`), separando `plantillaId` de `remeroRecordId` y exigiendo igualdad exacta tras normalizar.
  - **Filtro por Duración / Tiempo y Posicionamiento Vertical del Tooltip en Ficha Individual de Ergómetro (`dashboard-entrenador.html` y `dashboard-admin.html`)**:
    - Añadido el selector desplegable **`DURACIÓN`** / **`IRAUPENA`** (`#ergo-filter-tiempo`, opción por defecto `"Todas las duraciones"`) dentro de `#rower-ergometer-modal` junto a `MES`, ordenado de menor a mayor duración en segundos y compatible con formatos `"mm:ss"`, `"h:mm:ss"` y segundos numéricos.
    - Mejorada `showErgoTooltip()` para medir `tooltip.offsetHeight` frente al alto visible del contenedor de la gráfica (`#ergo-chart-wrapper` / `#ergo-chart-container`) y voltear automáticamente el tooltip **por encima** del punto cuando tocaría el borde inferior, evitando cortes en puntos bajos.
  - **Actualización de Propuesta de Baremos (`PROPUESTA_BAREMOS_AIRTABLE.md`)**:
    - Acordado el **Enfoque 1** (`Score_Pilar_A` fijo siempre sobre `70` puntos: `30` Experiencia + `20` Nivel Técnico [`Tecnica_Agua` 0–10 manual + `Nota_Ergometro` 0–10 auto] + `20` Entrenamiento).
    - Definido el baremo de `Nota_Ergometro` basado exclusivamente en el **último `Test`** de la temporada activa (`0` si no hay test), sin filtro de banco ni duración en la fórmula y calibrado por `Sexo` (`Hombre` y `Mujer`) para **remeros veteranos de traineras (> 45 años)** con referencia base de 6 minutos en banco fijo.
  - **Sincronización Universal de Versión `V2.7.0`**:
    - Actualizado el indicador de versión a `V2.7.0` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).

* **Versión V2.6.0 - Soporte Integral de Temporadas Cerradas (`es_resumen`), Cambio Dinámico de Temporada en Ranking de Ergómetro y Documentación de Baremos**:
  - **Historial y Gráfica de Ergómetro en Temporadas Cerradas (`dashboard-remero.html`, `dashboard-entrenador.html`, `dashboard-admin.html`)**:
    - Adaptado el módulo de historial/gráfica de ergómetro (tanto en la vista personal de remero vía `Dashboard_Remero` como en la ficha individual del entrenador/admin vía `Consulta_Ergometro_Remero`) para procesar el campo booleano `es_resumen` en raíz y por registro.
    - Para ítems con `es_resumen = true`: renderiza etiqueta mensual (`mes`, ej. `nov 2026`) sin día, añade la indicación con singular/plural correcto (`"media mensual (1 sesión)"` / `"media mensual (N sesiones)"`), suma el campo `sesiones` en los badges/contadores de cabecera (`#ergo-modal-sessions-count`, `#ergo-filter-matches-badge` y `#ergo-filter-count-text`), muestra en la ficha de detalle la tarjeta `PESO` con `peso_usado` (o `"—"` si es `0`/ausente) igual que en sesiones normales, muestra en el detalle/tooltip los mejores registros del mes (`mejor_ratio`, `mejor_watts`, `mejor_metros`, ocultando los nulos), oculta el desglose/botón de intervalos, y trata `ratio_potencia_peso = null` como `"sin dato"` dejando un hueco en la línea de la gráfica (sin trazar como `0`), conservando intacta la agrupación por tipo de prueba, banco y duración (`tiempo_total` en segundos).
    - El tooltip de la gráfica SVG (`showErgoTooltip`) mide su ancho real tras mostrarse y se voltea/ajusta a la izquierda del punto dentro del contenedor visible (teniendo en cuenta `scrollLeft`) para evitar recortes en el borde derecho en los últimos puntos.
  - **Adaptación de Temporadas Cerradas en Panel Técnico (`Dashboard_Entrenador` en `dashboard-entrenador.html` y `dashboard-admin.html`)**:
    - Cuando `es_resumen === true` en la respuesta raíz de `Dashboard_Entrenador`, se oculta la matriz de asistencia por sesión (`entrenamientos[].asistencias`), los indicadores de inactividad / días sin ergómetro (`alerta_inactividad`, `ultimo_ergometro_fecha`, `ultimo_ergometro_dias`) y la tarjeta KPI `remeros_sin_peso_reciente` (ajustando el grid de 5 a 4 tarjetas), manteniendo sin cambios el resumen por remero (`equipo[].resumen_entrenamientos`: `agua`, `gimnasio`, `ambas`) y el último peso registrado (`ultimo_peso`, `fecha_ultimo_peso`).
  - **Ranking de Ergómetro en Temporadas Cerradas (`Ranking_Ergometro` en los 3 Dashboards)**:
    - Soporte completo para `es_resumen` en raíz y por sesión dentro de `Ranking_Ergometro`:
      - Muestra la nota informativa `"Temporada cerrada: mejores marcas de cada mes"` cuando la raíz devuelve `es_resumen = true`.
      - Contabiliza el valor real de `sesiones` por registro en lugar de `1` cuando `es_resumen = true`.
      - Formatea la fecha de la mejor marca como mes y año (`mes`, ej. `nov 2026`) y en la tabla del ranking técnico muestra el campo `peso` debajo del valor `W/kg` igual que en sesiones normales (`XX.X kg`, o `"—"` si es `0` o falta).
      - Si un registro con `es_resumen = true` incluye un campo numérico `eficiencia_wpal`, lo utiliza directamente como métrica de eficiencia (`W/pal`) en lugar de `watts_medios / paladas_medias` (conservando el cálculo estándar cuando es `null` o falta, y manteniendo `paladas_medias` en `ppm`).
      - Excluye del ranking por `ratio` los registros con `ratio_potencia_peso = null` y muestra `"sin dato"` en el resto de métricas sin interpretarlo nunca como `0`.
  - **Corrección de Cambio de Temporada y Desacoplamiento de Vistas en Ranking de Ergómetro**:
    - Implementado seguimiento de temporada consultada y en vuelo (`teamErgoLastFetchedSeason`, `teamErgoInFlightSeason`, `teamErgoFetchSeq` y `remeroLastFetchedSeason`, `remeroInFlightSeason`, `remeroErgoFetchSeq`), desacoplando por completo las pestañas de *Equipo* y *Mis Datos* en `dashboard-entrenador.html` y `dashboard-admin.html` para que `#trainer-season-selector` y `#season-selector` no interfieran entre sí.
    - En `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`, al cambiar de temporada se solicita la temporada correcta aunque exista otra petición previa en vuelo (descartando respuestas tardías obsoletas), se muestran estados vacíos reales cuando `sesiones: []` (limitando `defaultErgometerSampleSessions` únicamente al `catch` offline) y se restablecen automáticamente a `todos` / `GLOBAL` los filtros de mes o duración que no existan en la nueva temporada.
  - **Propuesta de Baremos en Markdown (`PROPUESTA_BAREMOS_AIRTABLE.md`)**:
    - Añadido documento técnico de referencia con la propuesta de cálculo y ponderación de baremos por asistencia a entrenamientos y marcas de ergómetro para su eventual implementación en Airtable.
  - **Sincronización Universal de Versión `V2.6.0`**:
    - Actualizado el indicador de versión a `V2.6.0` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).

* **Versión V2.5.0 - Autenticación Bearer en Webhooks de n8n, Sistema de Apodos de Remeros en Mayúsculas (Opción A - Capa Visual Frontend), Ranking Global de Rendimiento en Ergómetro y Optimización de Sincronización de Temporada 2027**:
  - **Autenticación Bearer en Webhooks de n8n y Control de Expiración de Sesión (`assets/auth-webhook.js`)**:
    - **Almacenamiento de `token` en Login**: En `index.html` y `login.html`, al recibir `LOGIN_OK` desde `https://aizburua.duckdns.org/webhook/login`, se guarda `data.token` en `sessionStorage` junto con `rol`, `remero_record_id`, `email`, `usuario_id`, `nombre` y `foto_url`.
    - **Cabecera `Authorization: Bearer <token>` Centralizada**: El script compartido `assets/auth-webhook.js` (cargado en `<head>` en `index.html`, `login.html`, `dashboard-remero.html`, `dashboard-entrenador.html`, `dashboard-admin.html`, `contacto.html`, `registro.html` y `solicitar-reset.html`) intercepta las llamadas a `https://aizburua.duckdns.org/webhook/*` (excepto `/webhook/login`) mediante `buildWebhookAuthHeaders()` para añadir `Authorization: Bearer <token>` sin enviar nunca el token a URLs fuera de la base de webhooks ni alterar payloads o lógica de negocio.
    - **Expiración ante HTTP `401` / `403`**: Cualquier respuesta `401` o `403` de un webhook protegido limpia `sessionStorage` (incluido el `token`), redirige a `login.html` y muestra el aviso `"Tu sesión ha caducado. Vuelve a entrar."`.
    - **Cierre de Sesión y Compatibilidad con Sesiones Previas**: `logout()` elimina el `token` mediante `clearAuthSession()`, `admin_impersonator_backup` conserva el `token` al volver de la vista espejo, y `handleLegacySessionOnStartup()` detecta al iniciar cualquier sesión guardada sin `token` (anterior a este cambio), limpiándola y mostrando la pantalla de login con el aviso de sesión caducada.
  - **Estandarización de Fecha/Hora en Registro de Peso (`registrar-peso`)**:
    - Unificada la función `formatFechaToSpainISO(dateVal)` y `submitWeightForm(e)` en `dashboard-entrenador.html` y `dashboard-admin.html` (pestaña *Mis Datos*) para igualar el comportamiento de `dashboard-remero.html`: el campo `fecha` se envía ahora siempre como marca temporal ISO completa con la hora local actual y offset español (`+01:00` / `+02:00`, p. ej. `2026-11-17T22:10:55.123+01:00`) en lugar de una fecha plana `YYYY-MM-DD`, incorporando además validación HTTP (`res.ok`) y feedback inline de error.
  - **Sistema de Apodos en Mayúsculas de Remeros (Frontend Mapping)**:
    - Implementado mediante la **Opción A** (capa de presentación frontend), sin modificar esquemas de base de datos en Airtable ni alterar webhooks en n8n:
      - **`GORKA`** $\rightarrow$ **`GIZONTXIKI`**
      - **`ROBERTO`** $\rightarrow$ **`TXISPI`**
      - **`J.ANTONIO` / `J. ANTONIO`** $\rightarrow$ **`POTXE`**
      - **`F.JAVIER` / `F. JAVIER`** $\rightarrow$ **`JABIER`**
      - **`JORGE`** $\rightarrow$ **`AGUAYO`**
      - **`RODOLFO`** $\rightarrow$ **`FITO`**
    - **Preservación Integral de Datos Canónicos**: Las claves primarias, IDs de registro, vinculaciones con `Plantilla_Temporadas`, llamadas a webhooks y rutas de fotografías oficiales (`/remeros/{año}/{NOMBRE}.jpg`) continúan utilizando los nombres canónicos reales, garantizando cero impacto en integraciones externas o almacenamiento en nube.
    - **Función Centralizada `getRowerDisplayName(rawName)` y Diccionario `ROWER_NICKNAMES`**:
      - Desplegado de forma transversal en `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`.
    - **Ámbitos de Visualización Actualizados**:
      - **Panel de Remero (`dashboard-remero.html`)**: Mensaje de bienvenida (`welcome-name`), slots de trainera comparativa, títulos de gráficas y podio/tabla del ranking de ergómetros.
      - **Consola del Entrenador (`dashboard-entrenador.html`)**: Badges de asistencia en entrenamientos, tabla de ranking y Pilar A, slots de tripulación Top 14, tabla de vigilancia de peso, títulos de modales de peso y ergómetro, podio y tabla de ranking de ergómetro, tarjetas de bancadas del simulador de trainera, tarjetas de remeros disponibles del simulador y alertas del modal de chequeo de tripulación (`crew-check-modal`).
      - **Consola de Administración (`dashboard-admin.html`)**: Todas las vistas técnicas de entrenador y datos de remero integradas, sumando la **Tabla de Gestión de Usuarios** y el **Registro de Auditoría de Accesos**, donde se muestra el apodo en mayúsculas acompañado de la referencia canónica `${APODO} (Nombre real)` para facilitar la correlación administrativa.
    - **Buscadores y Filtros Predictivos**: Todos los buscadores en tiempo real (clasificación de ergómetro, remeros disponibles en simulador y gestión de usuarios) admiten indistintamente la búsqueda por nombre real o por apodo.

  - **Módulo de Clasificación y Ranking de Rendimiento del Equipo (`#block-ranking-ergometro`)**:
    - Despliegue transversal en la consola técnica de Entrenador (`dashboard-entrenador.html`), en la Consola de Administración (`dashboard-admin.html`) y en el panel privado del Remero (`dashboard-remero.html`).
    - **Podio de Honor Top 3**: Tarjetas destacadas de alto impacto visual con diseño dark premium, avatar oficial, tipo de banco, tipo de sesión, fecha, tiempo, vatios y paladas:
      - 1.º Puesto: Borde dorado, corona dorada e insignia `1º PUESTO`.
      - 2.º Puesto: Borde plateado e insignia `2º PUESTO`.
      - 3.º Puesto: Borde bronce e insignia `3º PUESTO`.
    - **Tabla Completa de Posiciones**: Clasificación con medallas visuales para el Top 3, nombre, insignias de banco (Fijo en cian, Móvil en púrpura), tipo (Entreno en verde, Test en ámbar), tiempo (`mm:ss`), metros totales, watts medios, columna **`EFIC. (W/PAL)`** (eficiencia en `W/pal` con cadencia en `ppm` debajo), ratio `W/kg` resaltado en oro (con el peso registrado en `kg` debajo exclusivamente en la vista *Equipo* de Entrenador y Admin, oculto en el ranking compartido de remeros por privacidad) y fecha local (`Europe/Madrid`).
  - **Métricas Intercambiables con Recálculo Inmediato**:
    - Conmutador con 4 métricas que reordenan en tiempo real la tarjeta personal, la gráfica anónima, las tarjetas del podio y la tabla de posiciones:
      - **Ratio W/kg** (`ratio`, métrica por defecto para potencia relativa al peso corporal).
      - **Watts Medios** (`watts`, potencia absoluta media).
      - **Distancia (m)** (`metros`, volumen total recorrido).
      - **Eficiencia (W/pal)** (`paladas`, potencia por palada calculada en `getSessionErgoEfficiency(s)` como `watts_medios / paladas_medias`, con respaldo en `cadencia_media`; premia mover más vatios con menor cadencia y devuelve `0` / `—` si falta alguno de los dos valores o es `<= 0`).
  - **Leyenda Contextual y Guía Desplegable de Métricas (Bilingüe ES/EU)**:
    - **Barra Contextual Dinámica**: Ubicada inmediatamente debajo de los botones de métrica (`updateErgoMetricLegend()` / `updateRemeroErgoMetricLegend()`), muestra en una línea la fórmula y criterio (*mayor = mejor*) de la métrica seleccionada y se sincroniza al cambiar de métrica o idioma.
    - **Guía Completa Desplegable (2×2)**: Accesible mediante el botón `Ver guía de métricas` / `Metriken gida ikusi` (`toggleErgoMetricsGuide()` / `toggleRemeroErgoMetricsGuide()`), despliega 4 tarjetas explicativas (**Ratio W/kg**, **Watts Medios**, **Distancia (m)** y **Eficiencia (W/pal)**) más notas sobre **Cadencia (`ppm`)** y la regla de desempate.
  - **Algoritmo Oficial de Ordenación y Desempate (`compareErgoSessions`)**:
    - Resuelve de manera estricta y transparente los casos de empate idéntico entre deportistas:
      1. **Métrica Principal**: Ordenación descendente según la métrica activa seleccionada (en `paladas`, ordena de mayor a menor `W/pal` vía `getSessionErgoEfficiency()`).
      2. **Primer Desempate**: En caso de empate idéntico (diferencia `<= 0.0001`), desempata quien acredite mayor potencia absoluta en **Watts Medios** (`watts_medios`).
      3. **Segundo Desempate**: Si persiste el empate en vatios, desempata la mayor distancia en **Metros Totales** (`metros_totales`).
    - Evita asignaciones arbitrarias o dependientes del orden en que los registros llegaron desde Airtable o n8n.
  - **Modos de Clasificación (Agrupación)**:
    - Selector desplegable **"Clasificación"** con dos enfoques de análisis deportivo:
      - **`Mejor marca x remero` (`best_per_rower`, por defecto)**: Agrupa los datos por deportista y presenta una única fila por remero correspondiente a su mejor registro según la métrica elegida. Evita que un deportista con varias marcas sobresalientes monopolice los puestos del podio y muestra la jerarquía real del equipo.
      - **`Todas las sesiones` (`all_sessions`)**: Lista exhaustiva de todas las sesiones individuales realizadas por el equipo que cumplan los filtros, permitiendo auditar la totalidad de entrenamientos y marcas históricas registradas.
  - **Filtros Reactivos Multidimensionales**:
    - **Periodo / Mes**: Toda la temporada (por defecto), últimos 30 días, o meses naturales específicos.
    - **Sexo**: Todos, Hombres, Mujeres.
    - **Banco**: Todos los bancos, Móvil, Fijo.
    - **Tipo de Prueba**: Todos los tipos, Entrenamiento, Test.
    - **Duración / Tiempo**: Todas las duraciones, 20 min, 30 min, 60 min, etc.
    - **Buscador Predictivo**: Búsqueda instantánea en vivo por nombre de remero.
  - **Corrección de Mapeo de Campos de Sesión**:
    - Alineación exhaustiva de las columnas de la tabla con los campos del JSON devuelto por el webhook:
      - Tiempo (`tiempo_total`), Metros (`metros_totales`), Watts (`watts_medios`), Paladas (`paladas_medias` / `cadencia_media`), Ratio W/kg (`ratio_potencia_peso`), Fecha (`fecha`).
  - **Prevención de Errores de Ámbito (`ReferenceError`) y Botón de Actualización**:
    - Exposición explícita de las funciones de actualización en el objeto global `window`: `window.refreshTeamErgometerRankings` en `dashboard-admin.html` y `dashboard-entrenador.html`, y `window.refreshRemeroTeamErgometerRankings` en `dashboard-remero.html`. Corrige la excepción `ReferenceError: refreshTeamErgometerRankings is not defined` al pulsar el botón `[ACTUALIZAR]`.
  - **Resolución y Carga Coordinada de Temporada (Temporada 2027)**:
    - Documentación de la secuencia de invocación de webhooks: el módulo de ranking envía únicamente `{ temporada: "2027" }` al endpoint `https://aizburua.duckdns.org/webhook/ranking-ergometro`, resolviendo la temporada activa desde `#trainer-season-selector`, `selectedTrainerSeason`, `trainerDataCache.temporada` o el fallback por defecto `"2027"`.
    - Almacena las sesiones en memoria (`teamErgoSessionsRaw` / `remeroTeamErgoSessionsRaw`) y precarga `rowerErgometerCache` por `plantilla_id` para evitar peticiones redundantes al abrir fichas individuales.

* **Versión V2.4.0 - Suite de Análisis de Ergómetros para Entrenador y Administrador (KPIs, Gráfica SVG Multibanco, Heatmap de Constancia de 12 Semanas y Desglose de Parciales con Barras de Potencia) y Reconceptualización a "Estado Físico y Rendimiento"**:
  - **Módulo de Ergómetros en Dirección Técnica (`dashboard-entrenador.html` y `dashboard-admin.html`)**:
    - **Indicador Dinámico en la Tabla de Remeros**: Visualización de la última sesión registrada (`hace N días` o `Sin ergómetro`) con estilo semántico por antigüedad (verde $\le 7$ días, ámbar $> 7$ días, gris tenue si es nulo) y conversión precisa a la zona horaria `Europe/Madrid`.
    - **Botón `[ERGÓMETROS]` con Consulta y Caché en Sesión**: Integrado junto a la gráfica de peso. Realiza la consulta segura POST a `https://aizburua.duckdns.org/webhook/consulta-ergometro-remero` (`{ plantilla_id }`), gestiona estados de carga, vacío y error (`PLANTILLA_NO_ENCONTRADA`), y almacena los resultados en memoria en `rowerErgometerCache` para evitar llamadas de red redundantes.
    - **Filtros Reactivos en Memoria**:
      - **Tipo**: *Entrenamiento + Test* (por defecto), *Entrenamiento*, *Test* y *Todos*.
      - **Banco**: *Todos* (por defecto), *Fijo* y *Movil*.
      - Aplican de forma coordinada e instantánea sobre las 4 tarjetas KPI, la gráfica de evolución temporal y la lista de sesiones.
    - **Cuatro Tarjetas KPI Avanzadas**:
      1. **Última sesión**: Fecha de la última sesión filtrada y antigüedad relativa en días.
      2. **Mejor ratio**: Valor récord de $W/\text{kg}$ entre las sesiones filtradas y fecha en la que se obtuvo.
      3. **Tendencia (30 días vs 30 días previos)**: Comparativa de potencia media entre los últimos 30 días y el periodo anterior de días 31 a 60, con cálculo automático de delta y flecha direccional ($\uparrow / \downarrow$).
      4. **Este mes**: Recuento total de sesiones y suma acumulada de metros recorridos en el mes natural corriente.
    - **Gráfica de Evolución Temporal Interactiva en SVG Nativo (Zero-Dependencies)**:
      - Selector de métrica dinámica: *Ratio W/kg* (por defecto), *Watts medios* y *Metros totales*.
      - Curvas independientes por modalidad de banco: **Banco Fijo** (dorado/ámbar `#eab308`) y **Banco Móvil** (cyan `#38bdf8`), con leyenda explicativa.
      - Marcadores circulares tipo anillo para sesiones de *Test* y puntos sólidos para entrenamientos estándar.
      - Tooltip interactivo flotante con posicionamiento dinámico e información completa de sesión (fecha, tipo, banco, tiempo, metros, watts y ratio).
    - **Mapa de Calor (Heatmap) de Constancia y Regularidad (Últimas 12 Semanas)**:
      - Matriz de 84 celdas correspondiente a las últimas 12 semanas (lunes a domingo en el huso de Madrid).
      - Escala de 4 niveles tonales según la carga de trabajo diaria ($0$, $1$, $2$, $3$ o más sesiones) y tooltip contextual con fecha y volumen del día.
      - Monitorización global independiente que contabiliza todas las sesiones del deportista sin verse alterada por los filtros de tipo o banco.
    - **Lista de Sesiones y Desglose Interactivo de Parciales con Barras Horizontales**:
      - Listado cronológico descendente con badges estilizados y métricas principales.
      - Expansión de fila interactiva que despliega barras de potencia proporcionales a los vatios de cada intervalo, número de parcial, tiempo (`mm:ss`), metros, vatios medios y ratio $W/\text{kg}$.
    - **Diseño Totalmente Responsivo**: Adaptación fluida de las tarjetas KPI a 2 por fila en pantallas móviles y contenedores con scroll horizontal táctil para evitar desbordamientos.
  - **Reconceptualización Funcional: "Estado Físico y Rendimiento"**:
    - Actualización del acceso en la barra de navegación superior de *Vigilancia Pesos* a **`ESTADO FÍSICO`** (`EGOERA FISIKOA`).
    - Actualización del título de cabecera del bloque a **`SEGUIMIENTO DE ESTADO FÍSICO Y RENDIMIENTO`** (`EGOERA FISIKOAREN ETA ERRENDIMENDUAREN JARRAIPENA`), reflejando la consolidación en un único panel de control de peso, ergómetros, asistencias y alertas.
  - **Optimización de Consulta de Histórico de Peso en Panel de Entrenador**:
    - **Endpoint Dedicado y Ligero (`consulta-pesos-remero`)**: Sustitución de la llamada anterior a `dashboard-remero` por el webhook dedicado `POST https://aizburua.duckdns.org/webhook/consulta-pesos-remero` enviando `{ "plantilla_id": "<plantilla_id>" }`, optimizando el consumo de red y acelerando la respuesta al recuperar exclusivamente el historial de pesajes ordenado cronológicamente de forma ascendente.
    - **Caché de Sesión en Memoria (`rowerWeightHistoryCache`)**: Almacenamiento local por remero durante la sesión del navegador para evitar llamadas de red redundantes al reabrir la gráfica.
    - **Aprovechamiento de Metadatos de Plantilla**: Los datos personales y deportivos del remero (nombre, fotografía, altura, posición) se obtienen directamente de la lista del equipo ya cargada en memoria, manteniendo íntegros la gráfica SVG, los estados de carga, estado vacío y gestión de errores (`PLANTILLA_NO_ENCONTRADA`).
  - **Protección y Feedback Inmediato en Confirmación de Asistencia (Anti-Rebote / In-Flight Guard)**:
    - **Despliegue Universal en los Tres Dashboards**: Implementado en `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html` para todas las confirmaciones de asistencia (entrenamientos: "SÍ", "NO", "OTRO HORARIO"; y regatas del calendario de competiciones).
    - **Bloqueo Inmediato y Guarda en Memoria**: Al pulsar cualquier botón de confirmación, se bloquean inmediatamente todos los botones de esa tarjeta o fila (`disabled`, `pointer-events-none`) y se activa una guarda booleana en memoria (`isConfirming`) que ignora cualquier pulsación adicional mientras la petición está en vuelo, previniendo condiciones de carrera y peticiones duplicadas a los webhooks de n8n.
    - **Indicador Visual "Enviando..."**: El botón pulsado actualiza instantáneamente su etiqueta a `"Enviando..."` / `"Bidalitzen..."` para feedback inmediato al usuario sin alterar la paleta de colores ni la estructura visual.
    - **Gestión de Respuestas y Resiliencia Defensiva**:
      - **Éxito (HTTP 200)**: Se consolida el estado final confirmado correspondiente (ej. badge "SÍ", "NO" o "OTRO HORARIO") exactamente como en el flujo original.
      - **Error o Timeout**: Se re-habilitan inmediatamente los botones de la tarjeta, restaurando sus etiquetas interactivas y mostrando el mensaje de error para permitir al usuario reintentar el envío.
  - **Corrección en Borrado de Avisos Oficiales (`dashboard-admin.html` y `dashboard-entrenador.html`)**:
    - Se corrigió el manejador de clic del icono de papelera para asegurar la captura del `aviso_id` y el envío de las credenciales de solicitante (`solicitante_nombre` y `solicitante_rol`) al webhook `POST https://aizburua.duckdns.org/webhook/borrar-aviso`, permitiendo a los administradores borrar comunicados globales y a los entrenadores sus avisos propios sin requerir intervención manual en Airtable.
  - **Limpieza de Opciones en Módulo de Ergómetro**:
    - Retirada integral de la opción "Descalentamiento" de todos los formularios de registro y filtros de los tres dashboards, acotando los tipos de sesión estrictamente a "Entrenamiento" y "Test".
  - **Sincronización Universal de Versión V2.4.0**:
    - Pie de página unificado y actualizado a `V2.4.0` en todas las páginas de la aplicación: `contacto.html`, `dashboard-admin.html`, `dashboard-entrenador.html`, `dashboard-remero.html`, `historia.html`, `index.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html` y `package.json`.

* **Versión V2.3.0 - Módulo Integral de Ergómetro, Desglose de Parciales, Filtros Dinámicos por Tipo de Sesión (Entrenamiento / Test), Sistema Tridimensional de Asistencia a Entrenamientos ("Otro horario"), Ajuste del Simulador de Trainera (Top 3 Entrenamientos de Agua y Conteo Robusto de Confirmados), Integración Universal en Todos los Paneles (Remero, Entrenador y Admin) y Estandarización de Cadencia (ppm)**:
  - **Sistema Tridimensional de Asistencia a Entrenamientos ("Sí", "No", "Otro horario")**:
    - **Tercera Opción de Respuesta**: Añadido el botón central `"VOY EN OTRO HORARIO"` / `"BESTE ORDUTEGI BATEAN"` con icono de reloj (`schedule`) y tonalidad ámbar (`bg-amber-950/40` desmarcado / `bg-amber-600` seleccionado) en las tarjetas de *"Próximos entrenamientos"* de todos los paneles (`dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).
    - **Cuatro Chips de Estado Exclusivos**: La fila de tarjetas de estado incluye el chip *"Otro horario: N"* en color ámbar. Cómputo exacto en navegador donde *"Sí"* suma solo `"Si"`, *"Otro horario"* suma solo `"Otro horario"`, y *"Sin responder"* excluye ambas respuestas.
    - **Envío Seguro y Prevención de Doble Envío**: Envío al webhook `confirmar-asistencia-entrenamiento` con deshabilitación preventiva de los tres botones durante la petición en curso.
    - **Cómputo en Tareas Pendientes**: Mapeo completo en `checkPendingTasks` donde `"Otro horario"` cuenta como respuesta confirmada (nunca como pendiente o no respondida).
  - **Módulo de Ergómetro (`#panel-ergometro`) y Despliegue Universal (Remero, Entrenador y Admin)**:
    - Implementación completa e idéntica tanto en el Panel de Remero (`dashboard-remero.html`) como en la ficha del remero de los paneles de Entrenador (`dashboard-entrenador.html`) y Administrador (`dashboard-admin.html`), con navegación unificada en subnav, pestañas y modal compartido.
    - **Navegación e Integración**: Sección dedicada integrada en el sistema de navegación y subnav (`ERGÓMETRO` / `ERGOMETROA`), scroll suave y detección activa de sección.
    - **Cabecera y Acción Rápida**: Título con iconografía deportiva y botón de acción destacada `[+ Nueva sesión]` / `[+ Saio berria]` para desplegar el modal de registro.
    - **Histórico Completo de Sesiones de Remoergómetro**:
      - Tabla cronológica ordenada de forma descendente que consume en memoria el array `historial_ergometro` provisto por el webhook `dashboard-remero`.
      - Métricas mostradas por fila: Fecha y hora local (conversión de UTC a zona horaria `Europe/Madrid`), Tiempo total (conversión de segundos a formato legible `mm:ss` o `h:mm:ss`), Metros totales, Watts medios, Paladas medias (en `ppm`) y Ratio de potencia/peso relativo (`W/kg` o guión `—` si no se dispone de peso corporal registrado).
      - **Desglose Interactivo de Parciales**: Filas expandibles con animación de flecha al hacer clic para consultar la sub-tabla detallada de intervalos (`Intervalo #`, `Tiempo`, `Metros`, `Watts`, `Paladas ppm`, `Ratio W/kg`).
      - Identificación automática de sesiones de solo totales, mostrando el indicador contextual *"Sin desglose por intervalos"* / *"Ez dago tartekoen xehetasunik"*.
  - **Formulario Modal de Registro de Sesiones (`#modal-ergometro`)**:
    - **Selectores de Tipo de Sesión y Banco**:
      - Situados en la parte superior del formulario, encima del selector de fecha:
        - **`Tipo`**: **Entrenamiento** (por defecto) y **Test** (enviado como `tipo_prueba`). Se eliminaron las opciones no utilizadas (*"Prueba"* y *"Descalentamiento"*).
        - **`Banco`**: **Fijo** (por defecto) y **Movil** (enviado como `tipo_banco`).
    - **Conmutador de Modalidad (Pill Switch)**:
      - **`Con parciales`** (por defecto): Permite configurar fecha/hora y añadir dinámicamente hasta 10 intervalos individuales (mínimo 1 requerido), con deshabilitación automática del botón de añadir al llegar a 10 filas y eliminación individual por fila.
      - **`Solo totales`**: Permite registrar el resumen global de la sesión (Tiempo total, Metros, Watts y Paladas medias) sin requerir el desglose por intervalos.
    - **Entrada de Tiempos Robusta**:
      - Campos numéricos independientes para **Minutos** y **Segundos** que se componen en cliente en cadenas con formato `"mm:ss"` (o `"hh:mm:ss"`), evitando que el backend interprete enteros erróneamente como segundos absolutos.
    - **Identificación Precisa de Remero (`id_unico`) en Todos los Roles**:
      - Tanto desde el panel de Remero como desde Entrenador y Administrador, el payload compone automáticamente el identificador normalizado `"{Nombre} - Temp. {Año}"` (o el `id_unico` de ficha activo), garantizando que las sesiones queden correctamente vinculadas al remero seleccionado.
    - **Control de Envío, Estados de Carga y Mapeo Defensivo de Errores**:
      - Bloqueo preventivo del botón `[GUARDAR SESIÓN]` durante la petición de red con indicador visual animado (*"GUARDANDO..."*).
      - Mapeo de respuestas de error inline sin perder los datos del formulario:
        - `DATOS_INVALIDOS` (400) ➔ *"Revisa los datos introducidos"* / *"Berrikusi sartutako datuak"*.
        - `PLANTILLA_NO_ENCONTRADA` (404) ➔ *"No se ha encontrado tu ficha de esta temporada"* / *"Ez da aurkitu denboraldi honetako fitxa"*.
        - `PESO_NO_REGISTRADO` (400) ➔ *"Necesitas registrar tu peso antes de guardar una sesión de ergómetro"* / *"Zure pisua erregistratu behar duzu ergometro saioa gorde aurretik"*.
      - Éxito (200 `ERGOMETRO_REGISTRADO`): Notificación de confirmación, cierre del modal y recarga instantánea del histórico.
  - **Filtros Desplegables en Memoria y Badges Visuales por Fila**:
    - Dos selectores de filtrado rápido situados sobre la tabla:
      - **`Tipo`**: *Todos* (por defecto), *Entrenamiento*, *Test*.
      - **`Banco`**: *Todos* (por defecto), *Fijo*, *Movil*.
    - Filtrado reactivo combinado en el cliente sobre el histórico ya cargado, garantizando latencia cero sin peticiones adicionales al servidor.
    - Insignias visibles y estilizadas por fila junto a la fecha:
      - **Badge Tipo**: Verde esmeralda (*Entrenamiento*) y Amarillo ámbar (*Test*). Soporte de compatibilidad para sesiones previas.
      - **Badge Banco**: Cyan neón (*Fijo* / *Finkoa*) y Púrpura (*Móvil* / *Mugikorra*). Ambos reflejados con valores por defecto (*Entrenamiento* / *Fijo*) para sesiones históricas previas.
  - **Optimización del Simulador de Trainera (Top 3 Entrenamientos de Agua y Conteo de Confirmados)**:
    - En el modo "Por Entrenamiento", el selector desplegable muestra **únicamente los 3 últimos entrenamientos de agua** (ordenados por fecha más reciente).
    - Cómputo unificado y profundo de remeros confirmados (`getSimulatorTrainingConfirmedRowers`) que analiza `si_lista`, `remeros_confirmados` (objetos o nombres), arrays de asistencia en la plantilla de remeros y campos de recuento, asegurando total coherencia entre la etiqueta `(X confirmados)` del desplegable y la tarjeta de quórum superior.
  - **Estandarización de Unidades: Cadencia en ppm / paladak minutuko**:
    - Sustitución unificada de la nomenclatura en inglés `spm` por **`ppm`** (**paladas por minuto**) en castellano y **`ppm`** (**paladak minutuko** / **batez besteko paladak**) en euskera en todos los textos, tablas, etiquetas y campos del módulo.
  - **Tolerancia a Fallos de Red en Sincronización de Tripulaciones**:
    - Protección con captura de excepciones (`try/catch` y `.catch()`) en llamadas fetch de sincronización (`bancada` y webhooks) para evitar bloqueos por *"Failed to fetch"*.
  - **Sincronización Universal de Versión V2.3.0**:
    - Pie de página unificado y actualizado a `V2.3.0` en todas las páginas de la aplicación: `contacto.html`, `dashboard-admin.html`, `dashboard-entrenador.html`, `dashboard-remero.html`, `historia.html`, `index.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html` y `package.json`.
  - **Punto de Restauración y Limpieza**:
    - Se eliminaron los dos backups más antiguos (`punto_restauracion_2026-09-26_07-59.tar.gz` y `punto_restauracion_2026-09-30_07-00.tar.gz`) y se generó el nuevo punto de restauración completo reflejando fecha, hora y versión del proyecto: `punto_restauracion_2026-10-27_07-32_v2.3.0.tar.gz`.

* **Versión V2.2.0 - Filtros de Convocatoria en Simulador de Trainera (Agua/Ambas y Regatas) y Auto-Alineación Inteligente Top 14**:
  - **Filtro de Convocatoria en el Simulador de Trainera (`#block-simulador`)**:
    - Implementado tanto en el **Dashboard del Entrenador** (`dashboard-entrenador.html`) como en la **Consola de Administración** (`dashboard-admin.html`).
    - **3 Modos de Convocatoria Instantáneos**:
      1. **`[👥 Plantilla Completa]`**: Modo libre que permite simular alineaciones con todos los remeros dados de alta.
      2. **`[🚣 Por Entrenamiento]`**: Desplegable interactivo que filtra y muestra exclusivamente los entrenamientos cuya modalidad sea **"Agua"** o **"Ambas"** (excluyendo sesiones exclusivas de gimnasio/ergómetro donde no se monta la embarcación). Al seleccionar una sesión, la lista lateral de remeros disponibles se restringe en tiempo real a aquellos que han confirmado su asistencia con un **`SÍ`**.
      3. **`[🏁 Por Regata]`**: Desplegable con todas las banderas y regatas del calendario oficial. Al seleccionar una regata, la lista lateral se filtra automáticamente para mostrar únicamente a los remeros con asistencia **`SÍ`** confirmada para esa prueba.
    - **Insignia Reactiva de Quórum y Estado de Tripulación**:
      - Si hay **≥ 14 remeros confirmados**: Insignia verde esmeralda `🟢 X remeros confirmados (Trainera completa: 14 necesarios)`.
      - Si hay **< 14 remeros confirmados**: Insignia ámbar pulsante `⚠️ X remeros confirmados (Faltan Y para completar 14 bancadas)`.
    - **Alerta Visual de Remero No Confirmado en Bancada**:
      - Si un remero está sentado en una bancada de la trainera pero no ha confirmado su asistencia para el evento seleccionado, su tarjeta de bancada se resalta con borde carmesí y una etiqueta `[person_off EZ BAIEZTATUA / NO CONFIRMADO]`.
    - **Auto-Alineación Inteligente Top 14 (`[⚡ Auto-Alinear Top 14]`)**:
      - Algoritmo que analiza el grupo de confirmados, selecciona automáticamente al mejor candidato para **Patrón**, clasifica a los remeros según su lateralidad natural (babor/estribor/proa) ordenados por puntuación de **Pilar A / Vatios**, y completa las 14 posiciones en un solo clic.

* **Versión V2.1.0 - Sistema Universal de Tareas Pendientes, Confirmación de Lectura de Avisos (Zero-Backend) y Consola de Administración Integral**:
  - **Hito de Actualización (Release V2.1.0)**:
    - Se despliega el sistema transversal de avisos, recordatorios y confirmación de lectura en todas las vistas de deportista y cuerpo técnico, garantizando que remeros y técnicos mantengan sus asistencias y lecturas siempre al día.
  - **Sistema Universal de Avisos y Tareas Pendientes (`#pending-tasks-modal` y `#btn-pending-tasks-bell`)**:
    - Implementado de forma transversal en el **Dashboard de Remero** (`dashboard-remero.html`), en la sección **MIS DATOS** del **Dashboard de Administrador** (`dashboard-admin.html`) y en **MI PERFIL (REMERO)** del **Dashboard de Entrenador** (`dashboard-entrenador.html`).
    - **Detección Automática**: Identifica al instante avisos no leídos de la Dirección Técnica, entrenamientos venideros sin confirmar asistencia (*SÍ / NO / 🐔*) y regatas del calendario pendientes de respuesta.
    - **Confirmación Explícita de Lectura de Avisos (Zero Backend)**:
      - Cada tarjeta del tablón de avisos (`#panel-avisos`) incorpora una insignia de estado (`PENDIENTE DE CONFIRMAR` / `LECTURA CONFIRMADA`) y un botón de acción interactivo `[👁️ HE LEÍDO EL AVISO]` / `[IRAKURRI DUT]`.
      - Al hacer clic, el aviso pasa a estado confirmado `[✅ Lectura confirmada]` de forma instantánea y persistente en `localStorage` (particionado por email/usuario), actualizando en tiempo real la campana de notificaciones y el modal de tareas pendientes sin necesidad de crear endpoints ni alterar la base de datos en el backend.
      - Botón global `[✓ CONFIRMAR TODOS LEÍDOS]` en la cabecera del tablón para validar todos los comunicados pendientes en un solo clic.
    - **Ventana Modal Inteligente**: Al acceder al apartado del remero, si existen pendientes se despliega automáticamente un modal emergente con contadores específicos y botones de navegación rápida con scroll suave y resaltado luminoso (`[LEER ➔]`, `[CONFIRMAR ➔]`, `[REVISAR ➔]`).
    - **Campana de Notificaciones en Navbar**: Icono permanente con badge pulsante en rojo que muestra el número total de tareas pendientes, permitiendo consultar el modal en cualquier momento con feedback de *"¡TODO AL DÍA!"*.
    - **Frecuencia Controlada**: Control de sesión vía `sessionStorage` para no interrumpir al usuario en cada navegación o refresco tras haber cerrado el modal.

  - **Nueva Consola de Administración Avanzada (`dashboard-admin.html`)**:
    - **Navegación Triple Integrada**: Acceso directo y fluido entre los tres entornos clave del club: `ADMINISTRACIÓN`, `EQUIPO` (Consola Técnica de Entrenador) y `MIS DATOS` (Ficha Privada del Remero).
    - **5 Submódulos de Control Operativo**:
      1. **ALERTAS**: Tarjetas KPI de vigilancia en tiempo real (*Cuentas Bloqueadas*, *Sin Cuenta Web*, *Alerta Peso*).
      2. **GESTIÓN DE USUARIOS**: Tabla unificada con buscador instantáneo en vivo, acciones de bloqueo/desbloqueo inmediato con un clic, e inspección directa de fichas de remeros.
      3. **CONTROL DE ACCESOS**: Auditoría de actividad, últimos accesos registrados, conteo de logins y días de inactividad de la plantilla.
      4. **AVISOS OFICIALES**: Tablón de comunicados institucionales y técnicos con publicación y borrado autorizado.
      5. **ALTA REMERO**: Formulario rápido para incorporar nuevos deportistas a la base de datos de Airtable con validación preventiva.
  - **Modo Soporte Admin / Vista Espejo (*Impersonation* en Caliente)**:
    - Permite al administrador inspeccionar en tiempo real y sin solicitar credenciales el panel exacto de cualquier remero (**Panel de Remero** con Pilar A, radar biomecánico, nutrición y pesajes) o técnico (**Dirección Técnica**).
    - Franja superior flotante dorada (*Sticky Notice Banner*) con identificación del usuario inspeccionado, botón de conmutación rápida entre roles (`[🔄 CAMBIAR A ENTRENADOR]` / `[🔄 CAMBIAR A REMERO]`) y botón de retorno inmediato en 1 clic (`[⬅️ VOLVER A ADMIN]`) que restablece la sesión del administrador de forma transparente.
  - **Carga Instantánea en 0 Segundos (Stale-While-Revalidate) y Arquitectura Defensiva**:
    - Persistencia local inteligente en `localStorage` particionada por usuario y temporada: renderizado inmediato de datos sin pantallas de bloqueo.
    - Sincronización en segundo plano con webhooks de n8n y encapsulación defensiva (*Try/Catch*) en bucles de renderizado, garantizando que el interfaz permanezca siempre reactivo y visible ante cualquier contingencia de red o variaciones en la estructura de datos.
  - **Recalibración de Alerta de Peso y Monitorización de Inactividad**:
    - Actualización del indicador y umbral de vigilancia a **`ALERTA PESO (≥ 13 DÍAS)`** (`PISU ALERTA (≥ 13 EGUN)`), calculando y resaltando de forma precisa a los deportistas con 13 o más días sin registrar pesaje.
  - **Gestión por Lotes de Entrenamientos y Protección Antiperdida**:
    - Selección múltiple de sesiones con borrado por lotes en cascada vía `Promise.all()`.
    - Buffer en memoria para calificaciones de *Nivel Técnico* y *Calidad de Entrenamiento* con confirmación en bloque (*Aceptar / Cancelar Cambios*), celdas destacadas en cian neón y prevención de salida accidental mediante modal de cambios no guardados.
  - **Experiencia Bilingüe Nativa (Euskera / Castellano)**:
    - Traducción y sincronización transversal inmediata (ES/EU) en todas las vistas, métricas, modales y avisos del club.

* **Versión V1.8.4 - Carga Instantánea con Caché Inteligente (Stale-While-Revalidate), Restauración de Backup y Resiliencia Defensiva en Selector de Temporadas**:
  - **Punto de Restauración y Limpieza**:
    - Se eliminó el backup más antiguo (`punto_restauracion_2026-08-18_08-51.tar.gz`) y se generó un nuevo punto de restauración completo con el estado previo (`punto_restauracion_2026-09-30_07-00.tar.gz`).
  - **Carga Instantánea en 0 Segundos (Stale-While-Revalidate)**:
    - En `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`, se implementó un sistema de persistencia local en `localStorage` particionado por usuario y temporada.
    - Al acceder tras el login o navegar entre pestañas, la interfaz renderiza y muestra **de forma inmediata (0 segundos de espera)** las tarjetas, tablas, estadísticas y entrenamientos previamente cacheados, eliminando la pantalla de bloqueo con el spinner (*"SINCRONIZANDO DATOS DEL CLUB..."*).
    - En segundo plano, se lanza la sincronización transparente con el webhook de n8n para actualizar cualquier cambio en vivo de manera imperceptible para el usuario.
  - **Icono de Gallina (🐔) Optimizado y de Gran Tamaño**:
    - Se ajustaron las etiquetas activas a `🐔 NO` / `🐔 EZ` con tipografía grande (`text-lg`) y en la vista de entrenador/admin se simplificó a `🐔 [N]` para maximizar la visibilidad del icono.
  - **Resiliencia Defensiva en Selector de Temporadas (`season-selector` y `trainer-season-selector`)**:
    - **Protección ante desvinculaciones o altas incompletas en Airtable**: Si un remero es dado de alta o modificado en Airtable sin haber enlazado aún su ficha anual en `Plantilla_Temporadas`, o si el webhook de n8n devuelve una lista de temporadas vacía (`[]`) o nula, el desplegable ya no queda en blanco ni con un cuadro negro sin opciones.
    - **Normalización de formatos**: Soporte universal tanto para objetos `{ anio: "2026", ... }` como para strings primitivos (`"2026"`), además de mapear campos alternativos (`temporada`, `temporada_registro`, `temporada_actual`, `temporada_activa`).
    - **Tolerancia a convenciones de n8n**: Compatible de forma nativa con `temporadas_disponibles` (snake_case) y `temporadasDisponibles` (camelCase).
    - **Fallback automático garantizado**: Si la lista devuelta por el servidor está vacía o no incluye el año activo, la interfaz inyecta y selecciona automáticamente la temporada activa (por defecto `"2026"`), garantizando que las funciones dependientes (`asistencia a entrenamientos`, `regatas`, `pesajes` y `gráficas de Pilar A`) sigan operando sin interrupción.
    - **Despliegue unificado**: Implementado de forma consistente en los tres paneles: `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`.

  - **Modo Soporte Admin / Vista Espejo (Impersonation de Remeros y Entrenadores)**:
    - **Acceso directo con un solo clic**: En `dashboard-admin.html` (pestaña *ADMINISTRACIÓN -> GESTIÓN DE USUARIOS* y pestaña *EQUIPO -> VIGILANCIA DE PESO*), se incorporó el botón **`[👁️ VER DASHBOARD]` / `[👁️ PERFIL]`** para cada integrante del club.
    - **Filtro de búsqueda rápida**: Se agregó una barra de búsqueda en tiempo real sobre la tabla de gestión de usuarios (`#admin-user-search-input`) para localizar al instante a cualquier deportista o técnico por su nombre o correo electrónico.
    - **Diálogo selector de rol de inspección (`#admin-impersonation-modal`)**: Al pulsar en ver dashboard, se abre una ventana modal donde el administrador puede elegir explícitamente entre:
      - **`[🚣 PANEL DE REMERO]`** (`dashboard-remero.html`): Inspección de métricas de Pilar A individual, radar biomecánico, pesajes, nutrición y asistencias personales.
      - **`[📋 DIRECCIÓN TÉCNICA (ENTRENADOR)]`** (`dashboard-entrenador.html`): Inspección de la consola técnica con alineaciones de trainera, ranking de tripulación, avisos y vigilancia de peso.
    - **Conmutación rápida bidireccional en caliente**: Tanto en el panel de remero como en el de entrenador, la franja superior fija dorada incorpora el botón **`[🔄 CAMBIAR A ENTRENADOR]`** / **`[🔄 CAMBIAR A REMERO]`**, permitiendo alternar al instante entre ambas interfaces de ese mismo integrante sin tener que volver a la consola de administración.
    - **Autenticación en espejo 100% real sin contraseña**: El administrador inspecciona la interfaz exacta que ve el usuario seleccionado, realizando las llamadas reales a los webhooks de n8n con su `remero_record_id` sin requerir su contraseña privada.
    - **Barra fija superior de aviso (*Sticky Notice Banner*)**: Al estar en vista espejo, una franja superior dorada (`#admin-impersonation-banner`) avisa de forma permanente al administrador que se encuentra en modo soporte, indicando el nombre y correo del usuario suplantado.
    - **Botón de retorno instantáneo**: Tanto en la barra superior como en el menú desplegable de usuario se incluye el botón **`[⬅️ VOLVER A ADMIN]`**, que restaura de forma transparente e inmediata la sesión completa del administrador (`sessionStorage`) y regresa a la consola de administración sin requerir reautenticación.
    - **Seguridad y compatibilidad**: La sesión original del administrador se respalda en `sessionStorage` de manera segura, permitiendo refrescar la página o auditar diferentes pestañas sin perder el rol de administrador.

* **Versión V1.8.3 - Selector y Borrado Múltiple por Lotes de Entrenamientos y Ajuste del Umbral de Inactividad de Peso a 13 Días**:
  - **Selector y Borrado Múltiple de Entrenamientos en Bloque (Opción A - Cero cambios backend)**:
    - En la sección **"PRÓXIMOS ENTRENAMIENTOS"** de `dashboard-entrenador.html` y `dashboard-admin.html`, se incorporó una casilla de selección individual (`checkbox`) en cada tarjeta de sesión.
    - Se añadió una barra superior de control con casilla de **"Seleccionar todos" / "Dena hautatu"** y un botón de acción rápida **"🗑️ Eliminar (N)" / "🗑️ Ezabatu (N)"**, que se visualiza dinámicamente al seleccionar una o más sesiones.
    - Las tarjetas seleccionadas adquieren un resaltado visual con borde ámbar suave (`border-yellow-500/60 bg-yellow-500/5`).
    - Al pulsar el botón de borrado masivo, se solicita confirmación bilingüe preventiva y se lanzan en paralelo las peticiones HTTP al webhook actual `https://aizburua.duckdns.org/webhook/borrar-entrenamiento` utilizando `Promise.all()`, manteniendo la compatibilidad total con la lógica existente de cascada en n8n/Airtable sin requerir modificación alguna en el backend.
    - Feedback con indicador de progreso ("Eliminando..." / "Ezabatzen...") y notificación emergente (*toast*) de éxito al finalizar la operación.
  - **Ajuste del Umbral de Inactividad de Peso a 13 Días**:
    - Se recalibró el umbral de activación de la alerta por inactividad de peso (`alerta_inactividad > 13`) en las tarjetas de KPI, en la tabla de *Vigilancia de Peso*, en la tabla de *Métricas Clave y Ranking* y en el panel de auditoría de usuarios de administración.
  - **Icono de Gallina (🐔) en No Asistencia**:
    - Tanto en el panel de **"Próximos Entrenamientos"** como en el **"Calendario y Asistencia de Competiciones"** (en los portales de remero, entrenador y administrador), al confirmar la no asistencia a una sesión o regata, el icono cambia dinámicamente al icono de gallina (`🐔 NO ASISTIRÉ` / `🐔 EZ NAIZ ETORRIKO`), mientras que antes de seleccionar se mantiene el botón neutral con aspa roja (`❌ NO ASISTIRÉ`).

* **Versión V1.8.2 - Sincronización de Temporada Activa en Gráfica de Evolución de Peso y Validación Sintáctica**:
  - **Sincronización por Temporada en Historial de Peso Individual**:
    - En la tabla de *Vigilancia de Peso y Alertas de Inactividad* (`#block-vigilancia-pesos`) de `dashboard-entrenador.html` y `dashboard-admin.html`, el botón de **"GRÁFICA"** de evolución individual ahora recupera de forma explícita la temporada seleccionada en el selector superior del panel (`selectedTrainerSeason` o `#trainer-season-selector`).
    - Al abrir la ventana modal, se envía el parámetro `{ remero_record_id, temporada: activeSeason }` al webhook `https://aizburua.duckdns.org/webhook/dashboard-remero`, asegurando que al consultar años anteriores (ej. temporada 2026) se muestre la serie de pesajes histórica exacta de dicho año en lugar de retornar la última temporada por defecto.
  - **Insignia Visual de Temporada en Modal de Gráfica**:
    - Se incorporó en la cabecera del diálogo modal (`#modal-rower-season-badge`) una insignia en tono ámbar/dorado con la temporada activa (`Temp. 2026` / `Denb. 2026`), ofreciendo confirmación visual inmediata del periodo consultado.
  - **Validación Sintáctica Integral y Carga Fluida**:
    - Depuración de scripts en cliente y verificación rigurosa de sintaxis en todos los bloques `<script>`, garantizando la carga instantánea y sin bloqueos de la consola de administración y del panel de entrenador.

* **Versión V1.8.1 - Alertas Visuales de Edad Veterana (<45 Años) en Simulador de Trainera e Informe de Chequeo**:
  - **Fichas de Remeros en Simulador**:
    - Se incorporaron alertas visuales específicas en color ámbar/dorado (`<45`) para cualquier deportista menor de 45 años tanto en el panel lateral de remeros disponibles como en las bancadas asignadas dentro de la trainera.
    - Resaltado diferenciado en la edad, badge destacado de advertencia (`ALERTA: <45 AÑOS / <45 URTE`) y borde contrastado para rápida identificación visual táctica.
  - **Informe del Modal de Chequeo de Tripulación (`crew-check-modal`)**:
    - Nueva sección de auditoría **"ALERTA: REMEROS MENORES DE 45 AÑOS"** / **"OHARRA: 45 URTETIK BEHERAKO ARRAUNLARIAK"** que lista detalladamente todos los tripulantes asignados a la embarcación con edad inferior a 45 años, su puesto exacto y su edad calculada, advirtiendo sobre la revisión del reglamento de veteranos.
    - Si todos los tripulantes asignados tienen 45 años o más, el informe emite un indicador de conformidad reglamentaria en verde (`EDAD VETERANA REGLAMENTARIA (≥ 45 AÑOS)`).
    - Soporte completo bilingüe sincronizado en castellano y euskera (`ES` / `EU`).
* **Versión V1.8.0 - Sistema de Guardado por Lotes y Confirmación de Métricas Técnicas y Calidad de Entrenamiento**:
  - **Buffer y Confirmación en Bloque ("Aceptar / Cancelar Cambios")**:
    - Se integró una barra de acciones en la cabecera de la tabla *Métricas Clave y Gestión de Remeros* (`#block-ranking`) en `dashboard-entrenador.html` y `dashboard-admin.html` con botones interactivos **"Aceptar Cambios"** y **"Cancelar Cambios"**, además de un badge dinámico con contador de modificaciones pendientes (`X cambio(s) sin guardar`).
    - Al editar valores en las columnas de **Nivel Técnico** o **Calidad de Entrenamiento**, los cambios se almacenan en un buffer en memoria local, eliminando peticiones HTTP individuales inmediatas y optimizando el consumo de red hacia el webhook `actualizar-nivel-tecnico`.
  - **Feedback Visual de Edición en Casillas**:
    - Las celdas modificadas pendientes de guardado se destacan instantáneamente en **cian neón** (`bg-cyan-950/70 text-cyan-300 border-2 border-cyan-400 ring-1 ring-cyan-400/40`) con un indicador luminoso pulsante, diferenciándose con nitidez de las celdas estándar doradas/amarillas.
    - Al pulsar *Aceptar Cambios*, se efectúa el guardado coordinado en paralelo de todas las modificaciones y, una vez persistidas con éxito, las casillas se consolidan en amarillo con los nuevos valores y se refresca el ranking y cálculo de Pilar A.
    - Al pulsar *Cancelar Cambios*, se descartan todas las alteraciones en memoria y la tabla se repinta a su estado previo sin alterar la base de datos.
  - **Protección Antiperdida de Datos y Modal de Advertencia (Unsaved Changes Dialog)**:
    - Se incorporó un sistema de intercepción ante cualquier navegación saliente mientras existan cambios pendientes (cambio de temporada en el selector, cambio de pestaña en el dashboard, cierre de sesión o clic en enlaces de navegación).
    - Despliegue de un modal de confirmación (`#unsaved-changes-modal`) que ofrece tres opciones: **Guardar Cambios**, **Descartar Cambios** o **Seguir Editando**.
    - Protección nativa en navegador mediante el evento `beforeunload` para prevenir cierres accidentales de pestaña o recargas fortuitas.
  - **Soporte Bilingüe y Toasts Notificadores**:
    - Soporte completo en castellano y euskera (`data-text-es` y `data-text-eu`) para toda la botonera, textos de estado, diálogos y notificaciones toast flotantes.

* **Versión V1.7.0 - Visualización Completa de Fecha y Hora en Competiciones y Sincronización Transversal**:
  - **Formato Completo de Fecha y Hora en Calendario de Regatas y Competiciones**:
    - En la sección *"CALENDARIO Y ASISTENCIA DE COMPETICIONES"* / *"ASISTENCIA Y CONVOCATORIAS A REGATAS"* de los tres paneles de control (`dashboard-remero.html`, `dashboard-entrenador.html`, `dashboard-admin.html`), la columna de fecha ha sido actualizada a **"FECHA Y HORA"** (`data-text-es="FECHA Y HORA"` / `data-text-eu="DATA ETA ORDUA"`).
    - Implementación del formateador unificado `formatCalendarRaceDate(rawDate)` que procesa de manera inteligente formatos ISO, fechas con hora (`YYYY-MM-DD HH:mm:ss`, `YYYY-MM-DDTHH:mm`), cadenas estándar o fechas simples, asegurando el renderizado uniforme en formato **`DD/MM/YYYY - HH:mm`** (o `DD/MM/YYYY` en caso de no especificarse hora).
  - **Sincronización Transversal de Dashboards (Remero, Entrenador y Administrador)**:
    - Soporte para creación y edición de regatas en el calendario con selector `datetime-local` en los paneles de gestión, garantizando que la hora de salida al agua/convocatoria quede registrada y visible para todos los remeros convocados.
    - Coherencia total de estilos, badges y tipografías doradas/carmesí entre las tablas de entrenamientos y las tablas de regatas en todos los roles.
  - **Documentación Técnica Word Integrada**:
    - Disponibilidad del documento técnico oficial `/Aizburua_Documentacion_Tecnica.docx`, estructurando la arquitectura de la plataforma, integración con Airtable y n8n, modelo de datos y manuales operativos.

* **Versión V1.6.0 - Sistema Integral de Nutrición Deportiva, Indicador de Intensidad de Entrenamientos, Calculadora de Macros/Hidratación y Banner Contextual Inteligente con Iconografía Dinámica**:
  - **Nuevo Campo y Medición de Intensidad en Entrenamientos (`intensidad` / `intenso`)**:
    - Control y visualización del nivel de Intensidad del Entrenamiento (Normal vs. Intenso / *Intxentsua*), leído directamente de la propiedad `intensidad` del JSON o deducido de las notas. Badges azul (`NORMAL / NORMALA`) y carmesí (`INTENSO / INTXENTSUA`).
  - **Banner Superior Contextual Inteligente**:
    - Evaluación en tiempo real de eventos: Entrenamientos próximos, entrenamientos intensos (<8h recuperación), regatas/competiciones (cuenta atrás y carga limpia 24-48h) o mantenimiento base.
  - **Iconografía Dinámica y Sesiones Mixtas**:
    - Detección de modalidades: Agua (`water`), Gimnasio (`fitness_center`), Ergo (`rowing`), Carrera (`directions_run`), Ciclismo (`directions_bike`) y soporte para dobles sesiones (`💧 + 🏋️`).
  - **Calculadora Nutricional Interactiva**:
    - Slider y campo numérico sincronizados de peso (50-115 kg) con cálculo en vivo de carbohidratos, proteínas e hidratación post-sesión.
  - **Guía Nutricional y FAQ Bilingüe (ES / EU)**:
    - Acordeón de 18 preguntas frecuentes desmintiendo mitos y detallando protocolos pre, durante y post-entreno en trainera.

* **Versión V1.5.0 - Simplificación de Consola de Administración, Carga Dinámica de Temporada Activa y Mejoras de Usabilidad**:
  - Carga dinámica de la temporada activa sin hardcode "2026".
  - Consola de Administración optimizada para gestión de usuarios, roles y bloqueos.
  - Persistencia visual de confirmaciones en regatas pasadas.
  - Tooltips con observaciones y notas en gráficas de peso.

* **Versión V1.4.0 - Módulo de Próximos Entrenamientos y Desglose Interactivo de Asistencia**:
  - Tarjeta de próximos entrenamientos con confirmación rápida "✅ SÍ" / "❌ NO".
  - Menú desplegable interactivo de participantes por estado (Sí, No, Sin responder).

* **Versión V1.3.0 - Registro de Accesos, Nueva Columna de Total Accesos y Legibilidad de Tablas**:
  - Columna `Total_Accesos` en la tabla de administración.
  - Encabezados contrastados (`bg-[#18181c]`) con borde dorado y tipografía amarilla.

* **Versión V1.2.0 - Autorización y Gestión de Borrado de Avisos en Webhook**:
  - Control de borrado por autor para entrenadores y permisos globales para administradores.

* **Versión V1.1.0 - Menú Desplegable de Usuario, Modal de Cambio de Contraseña y Reportes Deportivos (Plentzia 2026)**:
  - Rediseño de avatar con menú interactivo y diálogo modal para cambio de clave.
  - Integración de informes oficiales de Plentzia 2026.

* **Versión V1.0.1 - Normalización de Roles y Acceso Administrador Silencioso**:
  - Normalización flexible de roles devueltos por el webhook de login.

---

## 🧹 9. Limpieza y Archivos Omitibles

### 9.1 Archivos de Desarrollo (Omitibles / Eliminables en producción)
* `dev-server.js`: Servidor Express de desarrollo local para el entorno de AI Studio.
* `metadata.json`: Metadatos específicos de AI Studio.
* `.env.example`: Documentación de variables de entorno de desarrollo.
* Carpeta `backups/`: Copias de seguridad históricas.

### 9.2 Archivos que SÍ deben mantenerse
* `build.js`: Script de empaquetado y compatibilidad de rutas Unix para Vercel.
* `package.json`: Configuración de scripts de construcción.
* Directorios `public/` y `assets/`: Imágenes, logotipos oficiales, documentos y gráficos.

---

## 🚀 10. Configuración de Despliegue en Vercel

### 10.1 Filtro local con `.vercelignore`
```text
n8n/
n8n-workflows/
*.json
!package.json
!metadata.json
```

### 10.2 Omitir compilación en Vercel ante cambios exclusivos en `n8n`
En **Vercel** -> **Settings** -> **Build and Deployment** -> **Ignored Build Step** -> **Custom**:
```bash
git diff --quiet HEAD^ HEAD -- . ':!n8n'
```\n