# Changelog

Todos los cambios notables en este proyecto serán documentados en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/)
y este proyecto se adhiere a [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.14.0] - 2026-12-30

### Añadido en 2.14.0

- **Resumen Compacto de Recuentos de Asistencia en Portal de Remer@s (`dashboard-remero.html`, `dashboard-entrenador.html`, `dashboard-admin.html`)**:
  - En `dashboard-remero.html`, línea de recuentos calculada en memoria a partir de `companeros[]`, `entrenamientos[].asistencias[]` y `calendario[].asistencias[]` (sin nuevas peticiones ni cambios de webhook), renderizada estrictamente con `textContent` y **sin mostrar nombres**.
  - Formato: entrenamientos futuros `X Si · Y Otro horario · Z No · W sin confirmar`; regatas futuras sin `Otro horario`; regatas pasadas (`es_futura: false`) sin `sin confirmar`. Separadores `·` agrupados con `whitespace-nowrap`.
  - `sin confirmar` contabiliza solo remeros de `companeros[]` sin respuesta con `estado_ficha` `"Activo"` (vacío/ausente = `"Activo"`), excluyendo `"Lesionado"` y `"Baja"` como pendientes (sus respuestas sí cuentan si contestaron). Si faltan `companeros[]` o `asistencias[]`, se conserva la leyenda previa.
  - `confirmCalendarAsistencia` y `confirmTrainingAsistencia` actualizan la entrada propia en memoria mediante `upsertOwnRosterAttendance` para refrescar contadores al instante.
  - Incorporados también los helpers de leyenda de recuentos (`normalizeAttendanceOption`, `extractCountsFromObject`, `extractCountsFromTeamArray`, `resolveRowerTrainingCounts`, `resolveRowerRegataCounts`, `applyRowerAttendanceCountDelta`, `buildAttendanceCountLegendEl`) en `dashboard-entrenador.html` y `dashboard-admin.html`.
- **Edición Inline de `estado_ficha` (`dashboard-entrenador.html`, `dashboard-admin.html`)**:
  - Selector editable (`Activo` / `Lesionado` / `Baja`) en la tabla de equipo cuando la temporada está abierta y el rol tiene permiso de escritura (`canEditEstadoFicha` / `applyEstadoFichaSelects`), con modal de confirmación bilingüe ES/EU (`openEstadoFichaConfirmModal`).
  - Persiste mediante `POST /webhook/actualizar-estado-ficha`, muestra feedback toast (`showEstadoFichaToast`) y actualiza en memoria y re-renderiza las vistas dependientes (`renderTrainerRankingTable`, `renderTrainerWeightTable`, `renderTrainerAttendanceTable`, `renderTrainerEntrenamientos`, `renderTrainerSimulator`).

### Cambiado en 2.14.0

- **Capa de Autenticación y Modo Demo (`assets/auth-webhook.js`)**:
  - Añadidos `'companeros[].nombre'` y `'calendario[].asistencias[].nombre'` a `DEMO_MASK_PATHS` para enmascarado consistente en `Admin_Demo`.
  - Añadido `'actualizar-estado-ficha'` a `DEMO_WRITE_ENDPOINTS` con respuesta simulada `ESTADO_ACTUALIZADO` (`plantilla_id`, `estado_ficha`, `demo: true`) y excepción no destructiva ante HTTP `403` (sin expulsar la sesión).
- **Sincronización Universal de Versión `V2.14.0`**:
  - Actualizado el indicador de versión a `V2.14.0` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).

## [2.13.0] - 2026-12-28

### Añadido en 2.13.0

- **Nuevo Rol `Admin_Demo` (Modo Demo con Enmascarado PII y Escrituras Simuladas)**:
  - **Capa Central de Modo Demo (`assets/auth-webhook.js`)**:
    - Añadidos `isDemo()` (`rol === "Admin_Demo"`), `DEMO_ROLE`, `DEMO_USER_DISPLAY_NAME` (`"Demo Admin"`), `DEMO_USER_EMAIL` (`"demo.admin@example.com"`), `DEMO_LOGO_URL` y `DEMO_MASK_PATHS` (sin alterar nombres de eventos en `regatas`, `calendario`, `entrenamientos` ni `avisos`).
    - **`demoMask(json)`**: enmascara automáticamente las respuestas `200 OK` de los **5 endpoints READ** (`dashboard-entrenador`, `dashboard-remero`, `ranking-ergometro`, `consulta-pesos-remero`, `consulta-ergometro-remero`) usando un catálogo de **45 nombres × 45 apellidos** (2.025 combinaciones, hash FNV-1a estable), correos `<nombre>.<apellido>@example.com` y sustitución de `foto_url` / `avatar_url` por `DEMO_LOGO_URL`.
    - **Simulación de Escrituras (20 endpoints WRITE)**: interceptados en `window.fetch` sin petición de red, resolviendo tras ~`400 ms` con `{ status: "ok", ok: true, code: "OK", demo: true, message: "OK (modo demo)" }`.
    - **Insignia Fija**: `renderDemoModeBanner()` muestra un badge discreto en la esquina inferior izquierda (`"DEMO MODE - fictitious data"`) únicamente cuando `isDemo()` es verdadero.
  - **Enrutamiento y Permisos (`login.html`, `index.html`, `dashboard-admin.html`, `dashboard-entrenador.html`, `dashboard-remero.html`)**:
    - Normalización de `admin_demo` -> `Admin_Demo`, asignación de identidad demo en `sessionStorage`, omisión de escritura en `localStorage` (`last_access_*`) y redirección a `dashboard-admin.html`.
    - Misma visibilidad y navegación que `Admin` en los tres dashboards sin alterar el resto de roles ni el modo solo lectura de `Supervisor`.

### Cambiado en 2.13.0

- **Protección de Fallbacks, Caché Local y Actualizaciones en Memoria (`dashboard-admin.html`, `dashboard-entrenador.html`, `dashboard-remero.html`)**:
  - `formatFotoUrl()` devuelve siempre `DEMO_LOGO_URL` en modo demo y se reemplazó el `src="/remeros/CLAUDIO.jpg"` inicial estático en `dashboard-remero.html` por el logo del club.
  - `getRowerDisplayName()` omite apodos reales (`ROWER_NICKNAMES`) en modo demo; enmascarado de `defaultErgometerSampleSessions`, del fallback de Mundaka (`'IÑAKI'`) y de las lecturas de `cached_dashboard_*` sin sobrescribir cachés reales.
  - Actualizaciones en memoria tras escrituras simuladas en comunicados, entrenamientos, calendario, métricas técnicas, peso, ergómetro y `alta-remero`, manteniendo el feedback visual habitual en el resto de acciones.
  - Identidad visible en cabeceras/menús escrita con `textContent` como `"Demo Admin"` / `"demo.admin@example.com"`.
- **Sincronización Universal de Versión `V2.13.0`**:
  - Actualizado el indicador de versión a `V2.13.0` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).

## [2.12.0] - 2026-12-28

### Añadido en 2.12.0

- **Gestión de `estado_ficha` (`Lesionado` / `Baja`) (`dashboard-entrenador.html`, `dashboard-admin.html`)**:
  - Incorporados los helpers `normalizeEstadoFicha`, `isEstadoFichaInactive`, `createEstadoFichaBadgeEl` y `applyEstadoFichaBadges`, tratando cualquier valor vacío o ausente de `equipo[].estado_ficha` como `"Activo"`.
  - En **Entrenamientos** (`renderTrainerEntrenamientos`), los remeros `"Lesionado"` o `"Baja"` se excluyen de pendientes y del contador `? Sin responder`; si responden, su respuesta se sigue mostrando con normalidad.
  - En **Asistencia a Regatas** (`renderTrainerAttendanceTable`) y **Métricas / Equipo** (`renderTrainerRankingTable`), permanecen visibles con fila atenuada (`opacity-60`) y etiqueta discreta (`Lesionado` en ámbar / `Baja` en rojo); en regatas sin respuesta se muestra guion neutro `-` manteniendo el denominador `totalRowers`.
- **Integración en Simulador de Bancadas (`dashboard-entrenador.html`, `dashboard-admin.html`)**:
  - Los remeros `"Lesionado"` o `"Baja"` siguen visibles y atenuados (`opacity-60`) con su etiqueta en la lista de disponibles y en las tarjetas de bancada, pero quedan excluidos de `autoAlignConfirmedCrew()` (**Top 14**).

### Cambiado en 2.12.0

- **Ordenación Alfabética por Nombre Visible (`dashboard-entrenador.html`, `dashboard-admin.html`)**:
  - Estandarizada la ordenación alfabética usando `getRowerDisplayName()` en lugar de `nombre` crudo en las tablas de Métricas, Estado Físico, Asistencia, listas de Entrenamientos y Simulador de Bancadas.
- **Sincronización Universal de Versión `V2.12.0`**:
  - Actualizado el indicador de versión a `V2.12.0` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML.

## [2.11.0] - 2026-12-23

### Añadido en 2.11.0

- **Selector Visual Obligatorio de Tipo de Banco (`dashboard-remero.html`, `dashboard-entrenador.html`, `dashboard-admin.html`)**:
  - Sustituido el desplegable `<select>` con `Fijo` preseleccionado por dos tarjetas gráficas amplias (`role="radiogroup"`) con ilustraciones SVG a medida, bilingües ES/EU y navegación por teclado (flechas izquierda/derecha): **Banco Móvil** a la izquierda en verde esmeralda (asiento deslizante con flechas) y **Banco Fijo** a la derecha en ámbar (asiento anclado).
  - El modal se abre y se reinicia siempre sin ninguna opción preseleccionada, eliminando el fallback automático a `'Fijo'` y bloqueando el envío con aviso inline bilingüe y resaltado visual si falta elegir el banco.
  - Conservado el `<input type="hidden" id="erg-form-banco">` y los valores exactos `'Fijo'` / `'Movil'` sin cambios en URLs ni payloads de n8n.
- **Paladas (`p/m`) en Desglose por Intervalos y Tooltip de Evolución (`dashboard-entrenador.html`, `dashboard-admin.html`)**:
  - Añadido el dato de paladas por intervalo (`inv.paladas`, fallback a `inv.paladas_medias`) entre los watts y el ratio `W/kg` en cada fila de **Desglose por intervalos** (con `tabular-nums`), y añadido `paladas_medias` al tooltip interactivo de la gráfica de evolución temporal.
  - Estandarizada la unidad de cadencia de `s/m` a **`p/m`** (paladas/minuto) en resúmenes de sesión, filas de intervalos y tooltips.

### Cambiado en 2.11.0

- **Unificación Visual de Intervalos en *Mis Sesiones Ergo* (`dashboard-remero.html`, `dashboard-entrenador.html`, `dashboard-admin.html`)**:
  - Reemplazada la tabla simple desplegable por el mismo formato visual con barras horizontales proporcionales a `maxWatts`, tiempo, metros, watts, paladas (`p/m`) y ratio `W/kg` en verde esmeralda, cubriendo todos los roles (`Remero`, `Entrenador y Remero`, `Supervisor y Remero` y `Admin`) y manteniendo tipo, banco y peso aplicado en la cabecera.
- **Sincronización Universal de Versión `V2.11.0`**:
  - Actualizado el indicador de versión a `V2.11.0` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).

## [2.10.1] - 2026-12-22

### Cambiado en 2.10.1

- **Protección de Avatares y Compactación de Tablas (`dashboard-entrenador.html`, `dashboard-admin.html`)**:
  - Fijado ancho mínimo en la primera columna (`w-16 min-w-[64px] whitespace-nowrap`) y dimensiones protegidas en las fotos de remeros (`min-w-[40px] min-h-[40px] max-w-none shrink-0`) en las tablas de **Métricas**, **Estado Físico** y **Asistencia** para evitar que los avatares colapsen en resoluciones medias de escritorio.
  - Compactado el espaciado horizontal y tipografía de la tabla de 14 columnas de **Métricas** (`px-1.5 xl:px-2`, `text-[11px] xl:text-xs`) y de la barra superior de subsecciones en `dashboard-entrenador.html` para evitar recortes y barras de desplazamiento innecesarias.
- **Cambio de Contraseña en `Supervisor y Remero` (`dashboard-entrenador.html`)**:
  - Ajustada la ocultación de `#dropdown-change-password-btn` / `#password-change-modal` y las guardas de `openPasswordChangeModal()` y `handlePasswordChangeSubmit()` para restringir el cambio de contraseña **únicamente** al rol `Supervisor` puro, manteniéndolo visible y operativo para `Supervisor y Remero`, `Entrenador`, `Entrenador y Remero` y `Admin`.
- **Sincronización Universal de Versión `V2.10.1`**:
  - Actualizado el indicador de versión a `V2.10.1` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).

## [2.10.0] - 2026-12-22

### Añadido en 2.10.0

- **Arquitectura de 6 Roles Exactos y Separación de Permisos Técnicos / Remer@ (`login.html`, `dashboard-entrenador.html`, `dashboard-remero.html`, `dashboard-admin.html`, `assets/auth-webhook.js`)**:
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

### Cambiado en 2.10.0

- **Sincronización Universal de Versión `V2.10.0`**:
  - Actualizado el indicador de versión a `V2.10.0` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).

## [2.9.1] - 2026-12-18

### Cambiado en 2.9.1

- **Migración y Centralización de Dominio n8n (`https://aizburua.duckdns.org`)**:
  - Actualizado el origen compartido `N8N_WEBHOOK_ORIGIN` en [`assets/auth-webhook.js`](file:///c:/Proyectos/Desarrollo_Aizburua/assets/auth-webhook.js) a `https://aizburua.duckdns.org` (expuesto vía `window.N8N_WEBHOOK_ORIGIN` y `window.N8N_WEBHOOK_BASE_URL`).
  - Centralizadas todas las llamadas `fetch` y resolutores de rutas relativas de las 8 vistas HTML conectadas (`index.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `contacto.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`) para consumir `window.N8N_WEBHOOK_ORIGIN` con respaldo directo a `https://aizburua.duckdns.org`.
- **Sincronización Universal de Versión `V2.9.1`**:
  - Actualizado el indicador de versión a `V2.9.1` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).
- **Punto de Restauración y Limpieza**:
  - Eliminado el respaldo más antiguo (`backups/punto_restauracion_2026-12-03_11-20_v2.8.0.tar.gz`) y generado el punto de restauración `backups/punto_restauracion_2026-12-18_09-15_v2.9.1.tar.gz`.

### Corregido en 2.9.1

- **Corrección de Registro de Peso (`dashboard-admin.html`, `dashboard-entrenador.html`, `dashboard-remero.html`)**:
  - Resuelta la temporada activa de forma robusta (`#season-selector` -> `selectedRowerSeason` -> `resolveRowerSeasonValue`), forzada la recarga sin caché tras guardar peso o ergómetro y mejorado el aviso inline en pantalla ante errores `404` / `PLANTILLA_NO_ENCONTRADA` (sustituyendo `alert()` en `dashboard-remero.html`).

## [2.9.0] - 2026-12-11

### Añadido en 2.9.0

- **Nuevo Rol `Supervisor` (Solo Lectura en Dirección Técnica)**:
  - **Enrutamiento y Guardas de Acceso por Rol (`login.html`, `dashboard-entrenador.html`, `dashboard-admin.html`, `dashboard-remero.html`)**:
    - Normalización y soporte del rol `"Supervisor"` (con `S` mayúscula) en `login.html`, redirigiendo hacia `dashboard-entrenador.html` y permitiendo el acceso aunque `remero_record_id` venga vacío.
    - Guardas de acceso en `dashboard-admin.html` y `dashboard-remero.html` que redirigen de inmediato a `dashboard-entrenador.html` cuando `rol === "Supervisor"` sin ejecutar el resto de la página.
    - `dashboard-entrenador.html` admite `Admin`, `Entrenador` y `Supervisor`, conservando intacto el comportamiento previo para el resto de roles.
  - **Modo Solo Lectura y Aislamiento de Datos Propios (`dashboard-entrenador.html`)**:
    - Añadido indicador bilingüe discreto en la cabecera (`#supervisor-readonly-badge`: `Supervisor - solo lectura` / `Ikuskatzailea - irakurtzeko soilik`) y ajuste de la tarjeta de bienvenida (`SUPERVISOR`).
    - Eliminación y bloqueo completo de la pestaña y widgets de datos propios (`#nav-btn-mis-datos`, `#btn-view-my-rower-profile-wrap`, `#tab-content-mis-datos`, `#btn-pending-tasks-bell`, `#pending-tasks-modal`, `#dropdown-change-password-btn`), sin realizar ninguna llamada a `/webhook/dashboard-remero`.
    - Conservadas todas las capacidades de consulta del equipo en modo lectura: vista `EQUIPO`, ficha de ergómetro (`consulta-ergometro-remero`), gráfica de pesos (`consulta-pesos-remero`), ranking de ergómetro, avisos activos, calendario de regatas, entrenamientos y selector de temporada.
    - Ocultación completa de todos los controles de creación, edición o borrado (avisos, calendario, entrenamientos y borrado por lotes, cambio de contraseña y barra de guardado de métricas), mostrando `nivel_tecnico` como texto plano sin `✎` y expandiendo las listas a ancho completo (`lg:col-span-12`).
    - Protección defensiva (`if (isSupervisorRole()) return;`) en todos los handlers JS de escritura y manejo no destructivo de respuestas HTTP `403` en `assets/auth-webhook.js` para mostrar mensajes de error genéricos sin expulsar la sesión.

### Cambiado en 2.9.0

- **Compactación de Pie de Página (`ANCHOR™`) y Ajuste de Pantalla Completa**:
  - Reducida la altura vertical del pie de página unificado (`py-3`, logotipo `h-10`, tipografía y márgenes compactos en `ANCHOR™`, `PLATAFORMA DE GESTIÓN DEPORTIVA` y `Tecnología desarrollada por ANCHOR · V2.9.0`) en las 10 vistas HTML.
  - Ajustados el relleno de `<main>` (`pt-24 pb-6`) y los márgenes/espaciados internos de las tarjetas en `index.html`, `login.html`, `registro.html` y `solicitar-reset.html` para encajar la vista completa en una sola pantalla de escritorio sin desplazamiento vertical.
- **Sincronización Universal de Versión `V2.9.0`**:
  - Actualizado el indicador de versión a `V2.9.0` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).
  - Actualización de la documentación técnica en Word a [`Aizburua_Documentacion_Tecnica_v1_8.docx`](file:///c:/Proyectos/Desarrollo_Aizburua/Aizburua_Documentacion_Tecnica_v1_8.docx).
- **Punto de Restauración y Limpieza**:
  - Eliminado el respaldo más antiguo (`backups/punto_restauracion_2026-11-20_08-52_v2.5.0.tar.gz`) y generado el nuevo punto de restauración completo de la versión `V2.9.0`: `backups/punto_restauracion_2026-12-17_12-59_v2.9.0.tar.gz`.

## [2.8.1] - 2026-12-11

### Añadido en 2.8.1

- **Identidad de Plataforma `ANCHOR™` en Pie de Página Universal**:
  - Incorporado el bloque tipográfico de marca **`ANCHOR™`** (`ANCHOR` en amarillo corporativo + superíndice `™` en rojo carmesí `#e6231e`), acompañado del subtítulo `PLATAFORMA DE GESTIÓN DEPORTIVA` y la firma `Tecnología desarrollada por ANCHOR` junto al indicador de versión en tipografía tabular dentro del pie de página de las 10 vistas HTML.
  - Integrada traducción dinámica bilingüe `ES` / `EU` (`KIROL KUDEAKETA PLATAFORMA` / `ANCHORek garatutako teknologia`) mediante `data-text-es` y `data-text-eu`, manteniendo `ANCHOR™` invariable y conservando intactas las cabeceras superiores de navegación.

### Cambiado en 2.8.1

- **Sincronización Universal de Versión `V2.8.1`**:
  - Actualizado el indicador de versión a `V2.8.1` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML.

## [2.8.0] - 2026-12-03

### Añadido en 2.8.0

- **Puntuación de Bancadas (`Pilar A + BIO`) en el Simulador de Trainera (`dashboard-entrenador.html` y `dashboard-admin.html`)**:
  - Cada tarjeta de remero asignado a un puesto de la trainera calcula y muestra la suma **`Pilar A + BIO`** específica de esa bancada (insignia `A+BIO`), con un tooltip nativo que desglosa el cálculo exacto (`Pilar A (X) + BIO (Y) = Z`) y redondeo limpio a 1 decimal (`getSimulatorSeatScoreDetails` / `formatSimulatorScoreNum`).
  - Actualizado el algoritmo de **Auto-Alineación Top 14 (`autoAlignConfirmedCrew`)** para evaluar a cada candidato según `Pilar A + bioKey` específico del puesto (`bio_patron`, `bio_b1`, `bio_b2`, `bio_b3b4b5`, `bio_b6`, `bio_proa`), optimizando la asignación al rol y bancada reales.
- **Leyenda Flotante de Puntuación por Posición en *Remeros Disponibles***:
  - Al pasar el ratón sobre cualquier tarjeta de `#simulator-available-rowers` se despliega un tooltip flotante anclado al `document.body` (`#sim-rower-score-tooltip`, evitando recortes de `overflow-y-auto` y ajustándose automáticamente al viewport) con el nombre, posición, insignia `Pilar A` y una cuadrícula con los **puntos totales (`Pilar A + BIO`)** para las 6 posiciones de popa a proa (**`Patrón`**, **`B1`**, **`B2`**, **`B3-B4-B5`**, **`B6`** y **`Proa`**).
  - Cada ficha muestra el desglose matemático (`pilarA + bio` o `pilarA - |bio|`) y resalta en verde esmeralda (`★`) la(s) posición(es) BIO más adecuada(s) aplicando las mismas reglas de elegibilidad que la tabla de métricas (`Patrón` solo elegible para patrones, empates resaltados, sin resaltado si no hay valores positivos).

### Cambiado en 2.8.0

- **Sincronización Universal de Versión `V2.8.0`**:
  - Actualización transversal del indicador de versión a `V2.8.0` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).
- **Punto de Restauración y Limpieza**:
  - Eliminado el respaldo más antiguo (`backups/punto_restauracion_2026-11-13_09-05_v2.5.0.tar.gz`) y generado el nuevo punto de restauración completo de la versión `V2.8.0`: `backups/punto_restauracion_2026-12-03_11-20_v2.8.0.tar.gz`.

## [2.7.0] - 2026-11-27

### Añadido en 2.7.0

- **Columnas Automáticas de Rendimiento en Tabla de Métricas del Equipo (`dashboard-entrenador.html` y `dashboard-admin.html`)**:
  - **`ENTRENAMIENTO` con badge `AUTO` (solo lectura)**: Eliminada la edición manual inline (`✎`) de `Calidad_Entrenamiento` en la tabla de métricas clave, incorporando el distintivo `AUTO` para reflejar que la puntuación procede del cálculo automatizado por asistencia.
  - **Nueva columna `ERGÓMETRO` con badge `AUTO` (solo lectura)**: Añadida a la derecha de `NIVEL TÉCNICO ✎` (manteniendo la edición manual inline de Técnica en Agua). Muestra `nota_ergometro` como `X/10`, presenta `"Sin test"` en tono ámbar tenue cuando `nota_ergometro === 0`, e incluye el tooltip nativo `"Último test: X.XX W/kg"` cuando `ratio_ultimo_test > 0` en temporadas abiertas (`es_resumen === false`).
  - **Resaltado de Posición Más Adecuada según BIO**: En `renderTrainerRankingTable()`, la(s) celda(s) BIO con mayor puntuación positiva (`> 0`) se destacan en verde esmeralda (`★`) junto con una línea compacta `★ Ideal: ...` / `★ Egokiena: ...` bajo `POSICIÓN` (`BIO PATRÓN` solo se evalúa si `POSICIÓN === "Patrón"`, se resaltan empates y no se resalta nada si todas son `<= 0`).
  - **Reordenación de Columnas BIO (de popa a proa)**: Tanto la cabecera de la tabla de métricas como el orden de renderizado en `bioDefs` (`dashboard-entrenador.html` y `dashboard-admin.html`) pasan a mostrarse en orden **`BIO PATRÓN`**, **`BIO B1`**, **`BIO B2`**, **`BIO B3-B4-B5`**, **`BIO B6`** y **`BIO PROA`**.
- **Desglose de Nivel Técnico en Pilar A (`dashboard-remero.html` — *Mis Datos*)**:
  - Para temporadas **`>= 2027`**, el apartado de Nivel Técnico dentro del desglose de **Pilar A** se bifurca en dos líneas independientes: `"Técnica en agua: X/10"` (`nivel_tecnico`) y `"Ergómetro: Y/10"` (`nota_ergometro`).
  - Si `nota_ergometro` es `0`, despliega junto a Ergómetro la indicación de ayuda `"Sin test — haz un test de ergómetro para sumar hasta 10 puntos"`.
  - Para temporadas **anteriores a `2027`**, mantiene intacta la visualización histórica tradicional en una sola línea.
- **Filtro por Duración / Tiempo en Ficha Individual de Ergómetro (`dashboard-entrenador.html` y `dashboard-admin.html`)**:
  - Selector desplegable **`DURACIÓN`** / **`IRAUPENA`** (`#ergo-filter-tiempo`, opción por defecto `"Todas las duraciones"`) en `#rower-ergometer-modal` junto al filtro de `MES`, ordenado cronológicamente de menor a mayor duración en segundos y con compatibilidad para formatos `"mm:ss"`, `"h:mm:ss"` y segundos numéricos.
- **Actualización de Propuesta de Baremos (`PROPUESTA_BAREMOS_AIRTABLE.md`)**:
  - Documentación del **Enfoque 1** (`Score_Pilar_A` fijo sobre `70` puntos: `30` Experiencia + `20` Nivel Técnico [`Tecnica_Agua` 0–10 manual + `Nota_Ergometro` 0–10 auto] + `20` Entrenamiento).
  - Definición del baremo de `Nota_Ergometro` calibrado exclusivamente por el **último `Test`** de la temporada activa (`0` si no hay test), sin restricción de banco ni duración en la fórmula, ajustado por `Sexo` (`Hombre` / `Mujer`) para **remeros veteranos (> 45 años)** con referencia base de 6 minutos en banco fijo.

### Cambiado en 2.7.0

- **Ajuste y Posicionamiento Vertical del Tooltip SVG en Gráfica de Ergómetro**:
  - La función `showErgoTooltip()` evalúa `tooltip.offsetHeight` contra la altura visible del contenedor (`#ergo-chart-wrapper` / `#ergo-chart-container`) y voltea automáticamente el tooltip hacia arriba del punto cuando colisiona con el borde inferior, previniendo recortes visuales en marcas de valor bajo.
- **Sincronización Universal de Versión `V2.7.0`**:
  - Actualización transversal del indicador de versión a `V2.7.0` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML (`index.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`, `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`).

### Corregido en 2.7.0

- **Identificación Exacta del Remero Conectado (`isCurrentLoggedInRower` y `areNamesEqual`)**:
  - Corregida la coincidencia por subcadenas/primer nombre en los 3 dashboards para evitar falsos positivos en nombres que comparten prefijo (ej. `MAITE` vs `MAITE_ZARRA` o `ALBERTO` vs `ALBERTO_A`), separando `plantillaId` de `remeroRecordId` y exigiendo igualdad exacta tras normalizar.

## [2.6.0] - 2026-11-20

### Añadido en 2.6.0

- **Historial y Gráfica de Ergómetro en Temporadas Cerradas (`dashboard-remero.html`, `dashboard-entrenador.html`, `dashboard-admin.html`)**:
  - Soporte integral en `Dashboard_Remero` y `Consulta_Ergometro_Remero` para procesar el indicador booleano `es_resumen` en raíz y por registro.
  - Para registros consolidados (`es_resumen = true`):
    - Visualización con etiqueta mensual (`mes`, ej. `nov 2026`) sin día y desglose textual en singular/plural (`"media mensual (1 sesión)"` / `"media mensual (N sesiones)"`).
    - Cómputo agregativo sumando el campo `sesiones` en badges y contadores de cabecera (`#ergo-modal-sessions-count`, `#ergo-filter-matches-badge` y `#ergo-filter-count-text`).
    - Tarjeta de detalle `PESO` con `peso_usado` (o `"—"` si falta o es `0`), e indicación en detalle/tooltip de las mejores marcas del mes (`mejor_ratio`, `mejor_watts`, `mejor_metros`, excluyendo nulos).
    - Ocultación automática del botón y desglose de intervalos en sesiones resumidas.
    - Tratamiento defensivo de `ratio_potencia_peso = null` como `"sin dato"`, generando un corte discontinuo en el trazado de la gráfica en lugar de forzar valor `0`.
  - Detección de ancho real en `showErgoTooltip()` con volteo automático hacia la izquierda del punto dentro del contenedor visible (`scrollLeft`), evitando recortes en los puntos situados en el extremo derecho.
- **Adaptación de Temporadas Cerradas en Panel Técnico (`Dashboard_Entrenador`)**:
  - Cuando `es_resumen === true` en la respuesta de `Dashboard_Entrenador`, se oculta la matriz detallada de asistencia por sesión (`entrenamientos[].asistencias`), los indicadores de inactividad (`alerta_inactividad`, `ultimo_ergometro_fecha`, `ultimo_ergometro_dias`) y la tarjeta KPI `remeros_sin_peso_reciente` (reconfigurando el grid a 4 tarjetas), manteniendo el resumen acumulado por deportista (`equipo[].resumen_entrenamientos`: `agua`, `gimnasio`, `ambas`) y su último peso (`ultimo_peso`, `fecha_ultimo_peso`).
- **Ranking de Ergómetro en Temporadas Cerradas (`Ranking_Ergometro` en los 3 Dashboards)**:
  - Soporte completo para `es_resumen` en el ranking del equipo:
    - Mensaje contextual `"Temporada cerrada: mejores marcas de cada mes"` ante `es_resumen = true` en raíz.
    - Contabilización del total acumulado en `sesiones` por fila en lugar de `1`.
    - Formateo de fecha como mes/año (`mes`, ej. `nov 2026`) y reflejo del campo `peso` bajo `W/kg` en la vista técnica (`XX.X kg` o `"—"`).
    - Uso prioritario de `eficiencia_wpal` cuando viene provisto en registros consolidados, con fallback al cálculo dinámico `watts_medios / paladas_medias` en ausencia del campo.
    - Exclusión del ranking por ratio de registros con `ratio_potencia_peso = null` y despliegue como `"sin dato"` en otras métricas.
- **Documentación de Propuesta de Baremos (`PROPUESTA_BAREMOS_AIRTABLE.md`)**:
  - Incorporación del documento técnico de referencia con la propuesta de cálculo y ponderación de baremos por asistencia a entrenamientos y marcas de ergómetro para Airtable.

### Cambiado en 2.6.0

- **Desacoplamiento de Vistas y Robustez en Cambio de Temporada (Ranking de Ergómetro)**:
  - Trazabilidad de peticiones en vuelo y secuencia (`teamErgoLastFetchedSeason`, `teamErgoInFlightSeason`, `teamErgoFetchSeq` y `remeroLastFetchedSeason`, `remeroInFlightSeason`, `remeroErgoFetchSeq`), desacoplando totalmente las pestañas *Equipo* y *Mis Datos* en `dashboard-entrenador.html` y `dashboard-admin.html` para evitar colisiones entre `#trainer-season-selector` y `#season-selector`.
  - Descarte inmediato de respuestas tardías obsoletas, estados vacíos limpios cuando `sesiones: []` (restringiendo `defaultErgometerSampleSessions` al modo offline) y reinicio preventivo a `todos` / `GLOBAL` en filtros de mes o duración inexistentes en la temporada destino.
- **Sincronización Universal de Versión `V2.6.0`**:
  - Actualización transversal del indicador de versión a `V2.6.0` en `package.json`, `README.md` y en el pie de página de las 10 vistas HTML.

## [2.5.0] - 2026-11-13

### Añadido en 2.5.0

- **Autenticación Bearer en Webhooks de n8n y Control de Expiración de Sesión (`assets/auth-webhook.js`)**:
  - **Módulo Compartido**: Incorporación de `assets/auth-webhook.js` en el `<head>` de todas las páginas web de la aplicación (`index.html`, `login.html`, `dashboard-remero.html`, `dashboard-entrenador.html`, `dashboard-admin.html`, `contacto.html`, `registro.html`, `solicitar-reset.html`).
  - **Persistencia de `token` en Sesión**: Almacenamiento automático de `data.token` en `sessionStorage` tras recibir respuesta exitosa `LOGIN_OK` desde `https://appia.mi-lab.es/webhook/login`, compartiendo ciclo de vida idéntico al resto de datos de sesión (`rol`, `email`, `remero_record_id`, `usuario_id`, `nombre`, `foto_url`).
  - **Inyección Centralizada y Alcance Restringido**: Helper `buildWebhookAuthHeaders()` e interceptor sobre `window.fetch` que adjuntan automáticamente la cabecera `Authorization: Bearer <token>` de forma exclusiva a las peticiones hacia `https://appia.mi-lab.es/webhook/*`, excluyendo taxativamente `/webhook/login` y cualquier recurso externo o estático.
  - **Control de Expiración y Redirección ante HTTP `401` / `403`**: Gestión transversal ante credenciales caducadas o rechazadas: purga integral de `sessionStorage` (incluido `token`), redirección automática a `login.html` y despliegue del mensaje contextual *"Tu sesión ha caducado. Vuelve a entrar."* en `#error-message`.
  - **Cierre de Sesión Seguro y Suplantación de Administrador**: Función `clearAuthSession()` integrada en `logout()` de todos los paneles para eliminar el token. Preservación íntegra y restauración transparente de `token` durante la vista espejo/suplantación de usuarios del administrador (`admin_impersonator_backup`).
  - **Validación de Sesiones Heredadas al Arranque**: Detección preventiva al cargar la interfaz (`handleLegacySessionOnStartup()` en `DOMContentLoaded`); si detecta sesiones previas sin `token` generadas antes de esta actualización, las invalida como caducadas, limpia el almacenamiento y redirige al usuario a la pantalla de login.
- **Estandarización de Fecha/Hora en Registro de Peso (`registrar-peso`)**:
  - Unificada la función `formatFechaToSpainISO(dateVal)` y `submitWeightForm(e)` en `dashboard-entrenador.html` y `dashboard-admin.html` (pestaña *Mis Datos*) para igualar el comportamiento de `dashboard-remero.html`: el campo `fecha` se envía ahora siempre como marca temporal ISO completa con la hora local actual y offset español (`+01:00` / `+02:00`, p. ej. `2026-11-17T22:10:55.123+01:00`) en lugar de una fecha plana `YYYY-MM-DD`, incorporando además validación HTTP (`res.ok`) y feedback inline de error.
- **Sistema de Apodos en Mayúsculas de Remeros (Frontend Mapping)**:
  - Implementación visual mediante la Opción A (capa de presentación frontend), sin alterar esquemas en Airtable ni endpoints en n8n.
  - Función centralizada `getRowerDisplayName(rawName)` y diccionario `ROWER_NICKNAMES` desplegados transversalmente en `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`:
    - `GORKA` $\rightarrow$ `GIZONTXIKI`
    - `ROBERTO` $\rightarrow$ `TXISPI`
    - `J.ANTONIO` / `J. ANTONIO` $\rightarrow$ `POTXE`
    - `F.JAVIER` / `F. JAVIER` $\rightarrow$ `JABIER`
    - `JORGE` $\rightarrow$ `AGUAYO`
    - `RODOLFO` $\rightarrow$ `FITO`
  - Preservación íntegra de nombres canónicos para claves primarias, enlaces de registro, llamadas a webhooks y rutas de fotos oficiales (`/remeros/{año}/{NOMBRE}.jpg`).
  - Ámbitos de visualización actualizados:
    - *Panel de Remero*: Mensaje de bienvenida (`welcome-name`), slots de trainera comparativa, títulos de gráficas y podio/tabla de ergómetros.
    - *Consola de Entrenador*: Badges de asistencia a entrenamientos, tabla de ranking y Pilar A, tripulación Top 14, tabla de vigilancia de peso, modales, podio/tabla de ranking de ergómetro, bancadas y remeros disponibles del simulador de trainera, y modal de chequeo de tripulación (`crew-check-modal`).
    - *Consola de Administración*: Vistas técnicas y personales integradas, sumando la Tabla de Gestión de Usuarios y el Registro de Auditoría de Accesos con formato `${APODO} (Nombre real)`.
  - Buscadores en tiempo real adaptados para admitir indistintamente nombres reales o apodos (clasificación de ergómetro, remeros disponibles en simulador y gestión de usuarios).
- **Módulo de Clasificación y Ranking de Rendimiento del Equipo (`#block-ranking-ergometro`)**:
  - Despliegue transversal en `dashboard-remero.html`, y tanto en las pestañas *Mis Datos* como *Equipo* en `dashboard-entrenador.html` y `dashboard-admin.html`.
  - **Podio de Honor Top 3**: Tarjetas destacadas con diseño dark premium, avatar oficial, tipo de banco, tipo de sesión, fecha, tiempo, vatios y paladas (1º puesto con borde y corona dorada, 2º puesto plata, 3º puesto bronce).
  - **Tabla Completa de Posiciones**: Clasificación con medallas visuales para el Top 3, insignias de banco (Fijo en cian, Móvil en púrpura), tipo (Entreno en verde, Test en ámbar), tiempo (`mm:ss`), metros totales, watts medios, columna **`EFIC. (W/PAL)`** (eficiencia en `W/pal` con cadencia en `ppm` debajo), ratio `W/kg` destacado en oro (con el peso registrado en `kg` debajo exclusivamente en la vista *Equipo* de Entrenador y Admin, oculto en el ranking compartido de remeros por privacidad) y fecha local (`Europe/Madrid`).
  - **Conmutador de Métricas Reactivo**: Reordenación en tiempo real de la tarjeta personal, la gráfica anónima, las tarjetas del podio y la tabla de posiciones según 4 métricas deportivas:
    - Ratio W/kg (`ratio`, métrica por defecto).
    - Watts Medios (`watts`).
    - Distancia en metros (`metros`).
    - **Eficiencia (W/pal)** (`paladas`, potencia por palada calculada en `getSessionErgoEfficiency(s)` como `watts_medios / paladas_medias` con respaldo en `cadencia_media`; premia mover más vatios con menor cadencia y devuelve `0` / `—` si falta algún valor o es `<= 0`).
  - **Leyenda Contextual y Guía Desplegable de Métricas (Bilingüe ES/EU)**:
    - **Barra Contextual Dinámica**: Situada bajo los botones de métrica (`updateErgoMetricLegend()` / `updateRemeroErgoMetricLegend()`), muestra en una línea la fórmula y criterio (*mayor = mejor*) sincronizada al alternar métricas o idioma.
    - **Guía Completa Desplegable (2×2)**: Desplegable mediante el botón `Ver guía de métricas` / `Metriken gida ikusi` (`toggleErgoMetricsGuide()` / `toggleRemeroErgoMetricsGuide()`), con 4 tarjetas explicativas (*Ratio W/kg*, *Watts Medios*, *Distancia* y *Eficiencia W/pal*) más notas sobre cadencia (`ppm`) y reglas de desempate.
  - **Algoritmo Oficial de Desempate (`compareErgoSessions`)**: Criterio de ordenación estricto:
    1. **Métrica Principal**: Ordenación descendente según la métrica activa seleccionada (en `paladas`, ordena de mayor a menor `W/pal` vía `getSessionErgoEfficiency()`).
    2. **Primer Desempate**: En caso de empate idéntico (diferencia `<= 0.0001`), desempata la mayor potencia absoluta en **Watts Medios** (`watts_medios`).
    3. **Segundo Desempate**: Si persiste el empate en vatios, desempata la mayor distancia en **Metros Totales** (`metros_totales`).
  - **Modos de Clasificación (Agrupación)**:
    - `Mejor marca x remero` (`best_per_rower`, por defecto): Agrupa los datos y presenta el mejor registro por deportista para evitar monopolios en el podio.
    - `Todas las sesiones` (`all_sessions`): Lista exhaustiva de todas las marcas y entrenamientos del equipo que cumplan los filtros.
  - **Filtros Reactivos Multidimensionales**: Filtrado en memoria por Periodo/Mes (toda la temporada, últimos 30 días o meses específicos), Sexo (Todos, Hombres, Mujeres), Banco (Todos, Móvil, Fijo), Tipo de prueba (Todos, Entrenamiento, Test), Duración/Tiempo y buscador predictivo de remeros en vivo.
- **Sincronización de Temporada 2027 y Caché en Sesión**:
  - Webhook `POST https://appia.mi-lab.es/webhook/ranking-ergometro` enviando `{ temporada: "2027" }` resuelto dinámicamente desde selectores o fallback.
  - Almacenamiento en memoria de sesiones (`teamErgoSessionsRaw` / `remeroTeamErgoSessionsRaw`) y precarga en `rowerErgometerCache` por `plantilla_id`.

### Cambiado en 2.5.0

- **Actualización de Versión en Pie de Página y Proyecto**:
  - Incremento global a `V2.5.0` en todas las páginas web de la aplicación (`index.html`, `dashboard-remero.html`, `dashboard-entrenador.html`, `dashboard-admin.html`, `historia.html`, `contacto.html`, `login.html`, `registro.html`, `solicitar-reset.html`, `terminos.html`) y en `package.json`.

### Corregido en 2.5.0

- **Corrección de Mapeo de Campos de Sesión**:
  - Alineación de columnas con las propiedades del JSON devuelto por el webhook (`tiempo_total`, `metros_totales`, `watts_medios`, `paladas_medias` / `cadencia_media`, `ratio_potencia_peso`, `fecha`).
- **Prevención de Excepciones de Ámbito (`ReferenceError`) en Botón de Actualizar**:
  - Exposición explícita de `window.refreshTeamErgometerRankings` (en entrenador y admin) y `window.refreshRemeroTeamErgometerRankings` (en remero) para resolver el fallo `ReferenceError: refreshTeamErgometerRankings is not defined` al pulsar `[ACTUALIZAR]`.

## [2.4.0] - 2026-10-29

### Añadido en 2.4.0

- **Suite de Análisis de Ergómetros para Entrenador y Administrador (`dashboard-entrenador.html` y `dashboard-admin.html`)**:
  - **Indicador Dinámico en Tabla de Remeros**: Muestra la última sesión registrada (`hace N días` o `Sin ergómetro`) con estilo semántico por antigüedad (verde $\le 7$ días, ámbar $> 7$ días, gris tenue) convertido al huso `Europe/Madrid`.
  - **Botón `[ERGÓMETROS]` con Caché en Sesión**: Integrado junto a la gráfica de peso, realiza consulta POST a `https://appia.mi-lab.es/webhook/consulta-ergometro-remero` (`{ plantilla_id }`), gestiona estados de carga/vacío/error (`PLANTILLA_NO_ENCONTRADA`) y almacena datos en memoria en `rowerErgometerCache`.
  - **Cuatro Tarjetas KPI Avanzadas**: Última sesión (fecha y días), Mejor ratio ($W/\text{kg}$ récord), Tendencia (comparativa 30 días vs 30 días previos con delta y flecha $\uparrow / \downarrow$) y Volumen del mes en curso (sesiones y metros).
  - **Gráfica de Evolución Temporal Interactiva en SVG Nativo (Zero-Dependencies)**: Selector de métricas (*Ratio W/kg*, *Watts medios*, *Metros totales*), curvas independientes por modalidad (Banco Fijo en ámbar `#eab308` y Banco Móvil en cian `#38bdf8`), marcadores por tipo (anillo para Test, punto sólido para Entrenamiento) y tooltip interactivo flotante.
  - **Heatmap (Mapa de Calor) de Regularidad de 12 Semanas**: Matriz de 84 celdas con 4 niveles tonales según carga de trabajo diaria y tooltip contextual.
  - **Lista de Sesiones y Desglose de Parciales con Barras Horizontales**: Listado cronológico con badges estilizados y filas expandibles que despliegan barras de potencia proporcionales por intervalo.
  - **Filtros Reactivos en Memoria**: Filtrado cruzado instantáneo por Tipo (*Entrenamiento + Test*, *Entrenamiento*, *Test*, *Todos*) y Banco (*Todos*, *Fijo*, *Movil*).
- **Protección y Feedback Inmediato en Confirmación de Asistencia (Anti-Rebote / In-Flight Guard)**:
  - Implementación transversal en `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html` para entrenamientos y regatas.
  - Bloqueo inmediato de interacción en botones de la tarjeta/fila (`disabled`, `pointer-events-none`) y guarda booleana `isConfirming` en memoria.
  - Cambio visual de texto a `"Enviando..."` / `"Bidalitzen..."`. Restauración inmediata ante fallos o consolidación del estado confirmado tras HTTP 200.
- **Optimización de Consulta de Histórico de Peso en Panel de Entrenador**:
  - Sustitución de la llamada pesada a `dashboard-remero` por el webhook dedicado y ligero `POST https://appia.mi-lab.es/webhook/consulta-pesos-remero` (`{ plantilla_id }`).
  - Caché de sesión en memoria `rowerWeightHistoryCache` y reutilización de datos de la plantilla ya cargada.

### Cambiado en 2.4.0

- **Reconceptualización Funcional: "Estado Físico y Rendimiento"**:
  - Actualización del acceso en barra de navegación de *Vigilancia Pesos* a **`ESTADO FÍSICO`** (`EGOERA FISIKOA`).
  - Renombrado de sección a **`SEGUIMIENTO DE ESTADO FÍSICO Y RENDIMIENTO`** (`EGOERA FISIKOAREN ETA ERRENDIMENDUAREN JARRAIPENA`).
- **Limpieza de Opciones en Módulo de Ergómetro**:
  - Eliminación definitiva de la opción obsoleta "Descalentamiento" en selectores, modales y filtros de todos los paneles, acotando los tipos a "Entrenamiento" y "Test".
- **Actualización de Versión en Pie de Página y Proyecto**:
  - Incremento global a `V2.4.0` en todas las páginas web de la aplicación y en `package.json`.

### Corregido en 2.4.0

- **Corrección en Borrado de Avisos Oficiales**:
  - Captura y envío riguroso de `aviso_id`, `solicitante_nombre` y `solicitante_rol` al webhook `POST https://appia.mi-lab.es/webhook/borrar-aviso` en `dashboard-admin.html` y `dashboard-entrenador.html`, solventando problemas de autorización y borrado en Airtable.

## [2.3.0] - 2026-10-06

### Añadido en 2.3.0

- **Sistema Tridimensional de Asistencia a Entrenamientos ("Otro horario")**:
  - **Tercera Opción de Respuesta Interactiva**: Incorporación del botón central `"VOY EN OTRO HORARIO"` / `"BESTE ORDUTEGI BATEAN"` con icono de reloj (`schedule`) y diseño distintivo en color ámbar (`bg-amber-950/40` en reposo, `bg-amber-600` al estar seleccionado) en las tarjetas de próximos entrenamientos en `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`.
  - **Cuatro Chips de Estado Exclusivos**: Añadido el chip interactivo *"Otro horario: N"* / *"Beste ordutegi bat: N"* en ámbar en la cabecera de las tarjetas de sesión para el cuerpo técnico, con desglose emergente de los deportistas que acudirán en turno alternativo.
  - **Cómputo Defensivo en Memoria**: Cálculo estricto donde *"Sí"* contabiliza únicamente `"Si"`, *"Otro horario"* suma solo `"Otro horario"`, y los deportistas con turno alternativo se excluyen de *"Sin responder"*.
  - **Prevención de Doble Envío**: Deshabilitación preventiva instantánea de los tres botones de asistencia (`Si`, `Otro horario`, `No`) con `opacity-50` e indicador animado durante la petición al webhook `confirmar-asistencia-entrenamiento`.
  - **Integración con Tareas Pendientes**: Mapeo completo en `checkPendingTasks` reconociendo `"Otro horario"` como respuesta válida y confirmada, evitando alertas erróneas de inasistencia o pendientes.
- **Módulo Integral de Ergómetro (`#panel-ergometro`) y Despliegue Universal**:
  - Implementación completa e idéntica en el Panel de Remero (`dashboard-remero.html`), en la ficha del remero de Entrenador (`dashboard-entrenador.html`) y de Administrador (`dashboard-admin.html`), con navegación unificada en subnav, pestañas y modal compartido.
  - Histórico cronológico descendente consumiendo el array `historial_ergometro` del webhook `dashboard-remero`.
  - Métricas completas: Fecha/hora local (`Europe/Madrid`), tiempo legible (`mm:ss` / `h:mm:ss`), metros, watts medios, cadencia en `ppm` y ratio relativo `W/kg`.
  - Desglose interactivo de parciales mediante filas expandibles para consultar la sub-tabla de intervalos (`Intervalo #`, `Tiempo`, `Metros`, `Watts`, `Paladas ppm`, `Ratio W/kg`), e identificación contextual de sesiones de solo totales.
- **Formulario Modal de Registro de Sesiones (`#modal-ergometro`)**:
  - Selectores de Tipo (*Entrenamiento*, *Test*, *Descalentamiento*) y Banco (*Fijo*, *Móvil*).
  - Modalidad interactiva por conmutador: *Con parciales* (hasta 10 intervalos) o *Solo totales*.
  - Entradas de tiempo robustas e independientes para minutos y segundos formateadas en `"mm:ss"`.
  - Identificación automática de remero (`id_unico`) en todos los roles y mapeo defensivo de errores (`DATOS_INVALIDOS`, `PLANTILLA_NO_ENCONTRADA`, `PESO_NO_REGISTRADO`).
- **Filtros Reactivos en Memoria y Badges Visuales**:
  - Filtros combinados sobre la tabla por Tipo (*Entrenamiento*, *Test*, *Descalentamiento*) y Banco (*Fijo*, *Móvil*) sin latencia ni peticiones adicionales.
  - Badges de estado estilizados por fila en función del tipo de prueba y modalidad de banco.

### Cambiado en 2.3.0

- **Optimización del Simulador de Trainera**:
  - En modo *Por Entrenamiento*, el selector desplegable restringe las opciones al Top 3 últimos entrenamientos de agua.
  - Cómputo unificado y profundo de remeros confirmados (`getSimulatorTrainingConfirmedRowers`) garantizando coherencia absoluta con el quórum.
- **Estandarización de Cadencia**:
  - Sustitución transversal de la unidad `spm` por **`ppm`** (*paladas por minuto* / *paladak minutuko*).
- **Tolerancia a Fallos de Red en Sincronización de Tripulaciones**:
  - Protección defensiva con `try/catch` y `.catch()` en llamadas de red para prevenir excepciones no controladas.
- **Actualización de Versión en Pie de Página y Proyecto**:
  - Incremento global a `V2.3.0` en todas las páginas web de la aplicación y en `package.json`.

## [2.2.0] - 2026-10-04

### Añadido en 2.2.0

- **Filtros de Convocatoria en Simulador de Trainera (`#block-simulador`)**:
  - Despliegue en `dashboard-entrenador.html` y `dashboard-admin.html` con 3 modos de convocatoria instantáneos: *Plantilla Completa*, *Por Entrenamiento* (filtrado por sesiones de Agua o Ambas y asistencia confirmada con *SÍ*) y *Por Regata* (filtrado por asistencia confirmada con *SÍ* a la prueba).
  - Insignia reactiva de quórum (verde para ≥14 confirmados, ámbar pulsante para <14).
  - Resaltado visual en borde carmesí y etiqueta de advertencia para remeros sentados en bancada sin asistencia confirmada.
- **Auto-Alineación Inteligente Top 14 (`[⚡ Auto-Alinear Top 14]`)**:
  - Algoritmo que clasifica la tripulación por lateralidad natural (babor, estribor, proa, patrón) y puntaje de Pilar A / Vatios para completar la embarcación en 1 clic.

## [2.1.0] - 2026-10-02

### Añadido en 2.1.0

- **Sistema Universal de Tareas Pendientes y Confirmación de Avisos (Zero-Backend)**:
  - Implementación transversal en `dashboard-remero.html`, `dashboard-admin.html` (sección Mis Datos) y `dashboard-entrenador.html` (Mi Perfil).
  - Detección automática de avisos no leídos, entrenamientos sin responder y regatas pendientes.
  - Confirmación explícita de lectura en cliente persistida en `localStorage` por usuario y botón global para validar todos los comunicados en un clic.
  - Campana de notificaciones fija en barra de navegación y modal inteligente al acceder.
- **Nueva Consola de Administración Avanzada (`dashboard-admin.html`)**:
  - Navegación triple integrada (`ADMINISTRACIÓN`, `EQUIPO`, `MIS DATOS`).
  - Submódulos integrales para Alertas KPI, Gestión de Usuarios con buscador en vivo, Control de Accesos, Tablón de Avisos y Alta de Remeros.
- **Modo Soporte Admin / Vista Espejo (*Impersonation* en Caliente)**:
  - Inspección directa de interfaces de remero y técnico sin solicitar contraseñas.
  - Franja flotante dorada con conmutación entre roles y botón de retorno instantáneo en 1 clic.

### Cambiado en 2.1.0

- **Recalibración de Alerta de Peso**:
  - Umbral de inactividad de peso ajustado y recalculado a `≥ 13 DÍAS`.
- **Gestión por Lotes de Entrenamientos y Protección Antiperdida**:
  - Borrado por lotes vía `Promise.all()` y buffer en memoria con confirmación para calificaciones de nivel técnico y calidad de sesión.

## [1.8.4] - 2026-09-30

### Añadido en 1.8.4

- **Carga Instantánea en 0 Segundos (Stale-While-Revalidate)**:
  - Persistencia inteligente en `localStorage` particionada por usuario y temporada en `dashboard-remero.html`, `dashboard-entrenador.html` y `dashboard-admin.html`.
  - Renderizado inmediato de datos sin pantallas de bloqueo ni spinners y sincronización transparente en segundo plano.

### Cambiado en 1.8.4

- **Resiliencia Defensiva en Selector de Temporadas**:
  - Normalización de formatos (objetos y primitivos) y fallback automático garantizado a temporada activa ante respuestas vacías o incompletas de Airtable/n8n.
- **Icono de Inasistencia Optimizado**:
  - Ajuste a etiquetas `🐔 NO` / `🐔 EZ` con tipografía de gran tamaño.

## [1.8.3] - 2026-09-30

### Añadido en 1.8.3

- **Eliminación en Lote de Entrenamientos (Batch Delete)**:
  - Nueva barra de acciones en la cabecera del bloque de próximos entrenamientos (`#block-entrenamientos`) en `dashboard-entrenador.html` y `dashboard-admin.html` con checkbox de *seleccionar todo* y botón **"ELIMINAR SELECCIONADOS"** con badge contador dinámico.
  - Cada tarjeta de entrenamiento incorpora un checkbox de selección individual. Al activarlo, la tarjeta se resalta con borde y fondo dorado para confirmación visual inmediata.
  - La función `batchDeleteSelectedTrainings` / `batchDeleteAdminSelectedTrainings` ejecuta el borrado en paralelo de todos los entrenamientos marcados tras solicitar confirmación, con soporte bilingüe (ES/EU) en el diálogo.
  - La barra de lote se oculta automáticamente si no hay sesiones futuras y reaparece al renderizarse las tarjetas.
- **Indicador Visual de Inasistencia (🐔)**:
  - El botón de remeros que no asistirán en las tarjetas de entrenamiento sustituye el texto `✗ No` por el emoji 🐔 con contador en fuente monoespaciada, aportando identificación visual rápida e inequívoca.
  - El mismo cambio se aplica en el popup de detalle de inasistencias (`toggleTrainingRowerList` tipo `'no'`): el título pasa a ser `🐔 NO ASISTIRÁN` / `🐔 EZ DIRA ETORRIKO`.

### Cambiado en 1.8.3

- **Actualización de Versión en Pie de Página**:
  - Incremento de versión global a `V1.8.3` en todas las páginas web de la aplicación (`index.html`, `login.html`, `registro.html`, `contacto.html`, `historia.html`, `terminos.html`, `solicitar-reset.html` y paneles de usuario).

## [1.8.2] - 2026-09-28

### Añadido en 1.8.2

- **Sincronización de Temporada Activa en Gráfica de Evolución de Peso**:
  - En la tabla *Vigilancia de Peso y Alertas de Inactividad* (`#block-vigilancia-pesos`) de `dashboard-entrenador.html` y `dashboard-admin.html`, el botón **"GRÁFICA"** de evolución individual recupera ahora de forma explícita la temporada seleccionada en el selector superior del panel (`selectedTrainerSeason` / `#trainer-season-selector`).
  - Al abrir el modal de gráfica, se envía el parámetro `{ remero_record_id, temporada: activeSeason }` al webhook `https://appia.mi-lab.es/webhook/dashboard-remero`, garantizando que al consultar años anteriores se muestre la serie histórica exacta de dicho año en lugar de la última temporada por defecto.
- **Insignia Visual de Temporada en Modal de Gráfica**:
  - Se incorporó en la cabecera del modal de gráfica (`#modal-rower-season-badge`) una insignia ámbar/dorada con la temporada activa consultada (`Temp. 2026` / `Denb. 2026`), ofreciendo confirmación visual inmediata del periodo consultado.

### Corregido en 1.8.2

- **Validación Sintáctica Integral y Carga Fluida**:
  - Depuración de scripts en cliente y verificación rigurosa de sintaxis en todos los bloques `<script>` de `dashboard-entrenador.html` y `dashboard-admin.html`, garantizando la carga instantánea y sin bloqueos en consola.

### Cambiado en 1.8.2

- **Actualización de Versión en Pie de Página**:
  - Incremento de versión global a `V1.8.2` en todas las páginas web de la aplicación (`index.html`, `login.html`, `registro.html`, `contacto.html`, `historia.html`, `terminos.html`, `solicitar-reset.html` y paneles de usuario).

## [1.8.1] - 2026-09-26

### Añadido en 1.8.1

- **Alertas Visuales de Edad Veterana (<45 Años) en Simulador de Trainera e Informe de Chequeo**:
  - **Fichas de Remeros en Simulador**:
    - Se incorporaron alertas visuales específicas en color ámbar/dorado (`<45`) para cualquier deportista menor de 45 años tanto en el panel lateral de remeros disponibles como en las bancadas asignadas dentro de la trainera.
    - Resaltado diferenciado en la edad, badge destacado de advertencia (`ALERTA: <45 AÑOS / <45 URTE`) y borde contrastado para rápida identificación visual táctica.
  - **Informe del Modal de Chequeo de Tripulación (`crew-check-modal`)**:
    - Nueva sección de auditoría **"ALERTA: REMEROS MENORES DE 45 AÑOS"** / **"OHARRA: 45 URTETIK BEHERAKO ARRAUNLARIAK"** que lista detalladamente todos los tripulantes asignados a la embarcación con edad inferior a 45 años, su puesto exacto y su edad calculada, advirtiendo sobre la revisión del reglamento de veteranos.
    - Si todos los tripulantes asignados tienen 45 años o más, el informe emite un indicador de conformidad reglamentaria en verde (`EDAD VETERANA REGLAMENTARIA (≥ 45 AÑOS)`).
    - Soporte completo bilingüe sincronizado en castellano y euskera (`ES` / `EU`).

### Cambiado en 1.8.1

- **Actualización de Versión en Pie de Página**:
  - Incremento de versión global a `V1.8.1` en todas las páginas web de la aplicación (`index.html`, `login.html`, `registro.html`, `contacto.html`, `historia.html`, `terminos.html`, `solicitar-reset.html` y paneles de usuario).

## [1.8.0] - 2026-09-23

### Añadido en 1.8.0

- **Buffer y Confirmación en Bloque ("Aceptar / Cancelar Cambios")**:
  - Barra de acciones integrada en la cabecera de la tabla *Métricas Clave y Gestión de Remeros* (`#block-ranking`) en `dashboard-entrenador.html` y `dashboard-admin.html` con botones **"Aceptar Cambios"** y **"Cancelar Cambios"**, y un badge dinámico con contador de modificaciones pendientes (`X cambio(s) sin guardar`).
  - Al editar valores de **Nivel Técnico** o **Calidad de Entrenamiento**, los cambios se almacenan en un buffer en memoria local, eliminando peticiones HTTP individuales inmediatas y optimizando el consumo de red hacia el webhook `actualizar-nivel-tecnico`.
- **Feedback Visual de Edición en Casillas**:
  - Las celdas con cambios pendientes de guardado se destacan en **cian neón** (`bg-cyan-950/70 text-cyan-300 border-2 border-cyan-400 ring-1 ring-cyan-400/40`) con un indicador luminoso pulsante, diferenciándolas de las celdas estándar doradas/amarillas.
  - Al pulsar *Aceptar Cambios*, se ejecuta el guardado coordinado en paralelo de todas las modificaciones; al completarse, las casillas se consolidan en amarillo con los nuevos valores y se refresca el ranking y cálculo de Pilar A.
  - Al pulsar *Cancelar Cambios*, se descartan todas las alteraciones en memoria y la tabla se repinta a su estado previo sin alterar la base de datos.
- **Protección Antipérdida de Datos y Modal de Advertencia (Unsaved Changes Dialog)**:
  - Sistema de intercepción ante cualquier navegación saliente mientras existan cambios pendientes (cambio de temporada, cambio de pestaña, cierre de sesión o clic en enlaces de navegación).
  - Modal de confirmación (`#unsaved-changes-modal`) con tres opciones: **Guardar Cambios**, **Descartar Cambios** o **Seguir Editando**.
  - Protección nativa en navegador mediante el evento `beforeunload` para prevenir cierres accidentales de pestaña o recargas fortuitas.
- **Soporte Bilingüe y Toasts Notificadores**:
  - Soporte completo en castellano y euskera (`data-text-es` y `data-text-eu`) para toda la botonera, textos de estado, diálogos y notificaciones toast flotantes.

### Cambiado en 1.8.0

- **Actualización de Versión en Pie de Página**:
  - Incremento de versión global a `V1.8.0` en todas las páginas web de la aplicación (`index.html`, `login.html`, `registro.html`, `contacto.html`, `historia.html`, `terminos.html`, `solicitar-reset.html` y paneles de usuario).

## [1.7.0] - 2026-08-19

### Añadido en 1.7.0

- **Formato Completo de Fecha y Hora en Calendario de Regatas y Competiciones**:
  - En la sección "CALENDARIO Y ASISTENCIA DE COMPETICIONES" / "ASISTENCIA Y CONVOCATORIAS A REGATAS" de los tres paneles de control ([`dashboard-remero.html`](file:///c:/Proyectos/Desarrollo_Aizburua/dashboard-remero.html), [`dashboard-entrenador.html`](file:///c:/Proyectos/Desarrollo_Aizburua/dashboard-entrenador.html), [`dashboard-admin.html`](file:///c:/Proyectos/Desarrollo_Aizburua/dashboard-admin.html)), la columna de fecha ha sido actualizada a "FECHA Y HORA" (`data-text-es="FECHA Y HORA"` / `data-text-eu="DATA ETA ORDUA"`).
  - Implementación del formateador unificado `formatCalendarRaceDate(rawDate)` que procesa de manera inteligente formatos ISO, fechas con hora (`YYYY-MM-DD HH:mm:ss`, `YYYY-MM-DDTHH:mm`), cadenas estándar o fechas simples, asegurando el renderizado uniforme en formato `DD/MM/YYYY - HH:mm` (o `DD/MM/YYYY` en caso de no especificarse hora).
- **Documentación Técnica Word Integrada**:
  - Disponibilidad del documento técnico oficial [`Aizburua_Documentacion_Tecnica.docx`](file:///c:/Proyectos/Desarrollo_Aizburua/Aizburua_Documentacion_Tecnica.docx), estructurando la arquitectura de la plataforma, integración con Airtable y n8n, modelo de datos y manuales operativos.

### Cambiado en 1.7.0

- **Sincronización Transversal de Dashboards (Remero, Entrenador y Administrador)**:
  - Soporte para creación y edición de regatas en el calendario con selector `datetime-local` en los paneles de gestión, garantizando que la hora de salida al agua/convocatoria quede registrada y visible para todos los remeros convocados.
  - Coherencia total de estilos, badges y tipografías doradas/carmesí entre las tablas de entrenamientos y las tablas de regatas en todos los roles.
- **Actualización de Versión en Pie de Página**:
  - Incremento de versión global a `V1.7.0` en todas las páginas web de la aplicación (`index.html`, `login.html`, `registro.html`, `contacto.html`, `historia.html`, `terminos.html`, `solicitar-reset.html` y paneles de usuario).

## [1.6.0] - 2026-08-14

### Añadido en 1.6.0

- **Sistema de Intensidad de Entrenamientos**:
  - Incorporación del campo y medición de intensidad (`Normal` / `Intenso` o *Normale* / *Intxentsua*) para sesiones deportivas.
  - Badges dinámicos de colores para la visualización del tipo de esfuerzo (azul para entrenamiento normal, carmesí para alta intensidad).
  - Conexión y persistencia de este campo mediante webhooks en los flujos de n8n correspondientes (`Publicar_Entrenamiento.json`, `Editar_Entrenamiento.json`, `Dashboard_Remero.json`).
- **Banner Superior Contextual Inteligente**:
  - Panel superior adaptativo en los dashboards que evalúa eventos deportivos en tiempo real y despliega 4 configuraciones basadas en las próximas sesiones/competiciones (entreno estándar, sesión intensa, regata inminente y modo de mantenimiento base).
- **Calculadora Nutricional Interactiva**:
  - Implementación de un selector deslizante (slider) y control numérico bidireccional de peso corporal (50 kg a 115 kg).
  - Cálculo automático en tiempo real de la reposición de carbohidratos (0.8, 1.2 o 1.5 g/kg de peso según intensidad), aporte de proteína de absorción rápida, recomendación de ingesta proteica diaria total (1.6 a 2.2 g/kg) y necesidades de rehidratación según la pérdida estimada.
- **Guía Nutricional y FAQ Deportiva Multilenguaje**:
  - Documentación bilingüe (Español / Euskera) interactiva con pautas de alimentación y tiempos (pre, durante y post-entreno en agua, ergómetro y gimnasio), alimentos recomendados/a evitar y suplementación contrastada científicamente (creatina, beta-alanina, cafeína, etc.).
- **Soporte Multidisciplinar y Doble Iconografía**:
  - Detección visual automática del tipo de disciplina deportiva (Agua, Gimnasio, Ergómetro, Carrera, Ciclismo) y representación gráfica múltiple para sesiones mixtas o combinadas (ej. "Agua y Gimnasio", "AMBAS", "Mixto").

### Cambiado en 1.6.0

- **Actualización de Versión en Pie de Página**:
  - Incremento de versión global a `V1.6.0` en todas las páginas web de la aplicación (`index.html`, `login.html`, `registro.html`, `contacto.html`, `historia.html`, `terminos.html`, `solicitar-reset.html` y paneles de usuario).

## [1.5.0] - 2026-08-05

### Añadido en 1.5.0

- **Persistencia Visual de Asistencia en Regatas Finalizadas**: La confirmación de asistencia del remero ("✅ SÍ ASISTIRÉ" / "❌ NO ASISTIRÉ") se mantiene visible mediante badges de estado incluso tras haber pasado la regata, en lugar de mostrar un guion neutro.
- **Visualización de Notas en Gráfica de Pesaje**: Tooltip emergente (hover) en `lineChart` y `modalWeightChart` para mostrar notas u observaciones del pesaje directamente sobre la gráfica.
- **Documentación Técnica de Flujos en README.md**: Incorporación de la Sección 6 en la documentación detallando el funcionamiento de los flujos automáticos de n8n (`Recordatorio_Peso`, `Recordatorio_Asistencia` y `Recordatorio_Asistencia_Entrenamientos`).

### Cambiado en 1.5.0

- **Carga Dinámica de Temporada Activa**: Eliminación de la temporada fija "2026" hardcodeada en `loadTrainerDashboardData()`. El sistema carga la temporada actual activa en curso devuelta por el backend de manera dinámica, consultando históricas solo por interacción explícita del usuario.
- **Simplificación de la Consola de Administración**: Eliminación del módulo duplicado de `GESTIÓN DE ENTRENAMIENTOS` en `dashboard-admin.html`. La programación de entrenamientos queda exclusivamente en el panel de Equipo/Entrenador, manteniendo la administración limpia y enfocada a usuarios, logs, avisos y embarcaciones.
- **Renombrado de Sección de Asistencia**: El título del bloque de asistencia de regatas pasa a ser **"ASISTENCIA Y CONVOCATORIAS A REGATAS"** (`data-text-es`) / **"ASISTENTZIA ETA ESTROPADETAKO DEIALDIAK"** (`data-text-eu`) en `dashboard-admin.html` (pestaña Equipo) y `dashboard-entrenador.html`.
- **Actualización de Navegación Pública (CONTACTO)**: Reemplazo del enlace "CLUB" por **"CONTACTO"** (`data-text-es="CONTACTO"` / `data-text-eu="HARREMANA"`) en la barra de navegación de todas las páginas públicas de acceso y registro.

## [1.4.0] - 2026-08-01

### Añadido en 1.4.0

- **Módulo de Próximos Entrenamientos en Vista de Remero**: Nueva sección "PRÓXIMOS ENTRENAMIENTOS" de ancho completo en la pestaña "Mis Datos" (`dashboard-remero.html`, `dashboard-entrenador.html`, `dashboard-admin.html`) que permite a los deportistas responder mediante botones de confirmación rápido.
- **Desglose Interactivo de Asistencia en Entrenamientos**: Menú desplegable dinámico para el cuerpo técnico que lista los nombres de los remeros clasificados según su estado de confirmación ("✓ Sí: N", "✗ No: N", "? Sin responder: N").
- **Robustez en Parsing de Datos**: Mapeo y procesamiento robusto de los nombres de la plantilla a cada lista de confirmación de asistencia, resolviendo casos donde los nombres vengan como strings o dentro de objetos JSON.

## [1.3.0] - 2026-07-26

### Añadido en 1.3.0

- **Nueva Columna "Total Accesos"**: Columna dedicada en la tabla de *Registro de Accesos* del panel de administración (`dashboard-admin.html`) para visualizar dinámicamente la propiedad `total_accesos` de los usuarios.

### Cambiado en 1.3.0

- **Contraste y Diferenciación Visual en Encabezados**: Rediseño de los encabezados (`<thead>`) de las tablas de usuarios y registro de accesos en `dashboard-admin.html` con fondo oscuro (`bg-[#18181c]`), borde inferior dorado (`border-b-2 border-yellow-500/50`) y tipografía dorada en negrita (`text-yellow-400 font-black`).
- **Formateo y Persistencia de Último Acceso**: Optimización de la función de formateo de fechas de *Último Acceso* para soportar múltiples formatos de fecha/ISO y almacenamiento local de marcas temporales en `login.html`.

## [1.2.0] - 2026-07-24

### Añadido en 1.2.0

- **Control de Borrado por Autor en Entrenadores**: Restricción visual del botón de borrado de comunicados en `dashboard-entrenador.html` para que solo se muestre si el autor del aviso coincide con el usuario en sesión.
- **Acceso de Administración Global**: Permiso global para el rol Administrador en `dashboard-admin.html` para borrar cualquier aviso sin restricción de autoría.
- **Payload de Borrado Enriquecido**: Envío de `solicitante_nombre` y `solicitante_rol` (`"Entrenador"` o `"Admin"`) en la petición a `POST https://appia.mi-lab.es/webhook/borrar-aviso`.
- **Gestión Defensiva de Errores (403 Forbidden)**: Mensaje de error estilizado y emergente en rojo `#e6231e` en Español y Euskera si la petición de borrado devuelve un estado `403`.

## [1.1.0] - 2026-07-21

### Añadido en 1.1.0

- **Menú desplegable de usuario**: Menú interactivo en el encabezado con opciones multilenguaje (Español/Euskera) para "Cambiar Contraseña" y "Cerrar Sesión".
- **Modal de cambio de contraseña**: Diálogo modal flotante (`#password-change-modal`) con desenfoque de fondo y transiciones.
- **Reportes deportivos 2026 (Plentzia)**: Documentos de informe oficial y estudio de optimización táctica para la Regata de Plentzia en `/public/informes/2026/`.

## [1.0.1] - 2026-07-17

### Corregido en 1.0.1

- **Redirección de administrador**: El webhook de login devolvía el rol en minúsculas (`"admin"`), pero la comparación en `login.html` era sensible a mayúsculas (`"Admin"`), lo que causaba una redirección incorrecta al panel de remeros. Se normalizó la comparación de roles para que sea insensible a mayúsculas/minúsculas y se añadió soporte de validación por `usuario_id` como alternativa en el panel de administración cuando no existe `remero_record_id`.
- **Sistema de avisos sin contenido**: Corregidas las inconsistencias en la inicialización del sistema de avisos que utiliza `localStorage` (clave `club_remo_avisos`). Se unificaron los métodos de renderizado y se añade una pre-carga de avisos por defecto cuando el navegador no tiene datos almacenados, con soporte de traducción multilenguaje (Español/Euskera) en todos los paneles (`dashboard-remero.html`, `dashboard-entrenador.html`, `dashboard-admin.html`).

## [1.0.0] - 2026-07-17

### Añadido en 1.0.0

- Landing page principal e interactiva (`index.html`) con visualización de tripulación, noticias y pie de página unificado.
- Panel privado del remero (`dashboard-remero.html`) con métricas individuales, gráficos de ergómetro en D3/Recharts, registro diario de peso y control de asistencia.
- Panel técnico del entrenador (`dashboard-entrenador.html`) con panel de control de tripulaciones, asignación de bancadas interactiva y promedios colectivos.
- Panel administrativo (`dashboard-admin.html`) para la gestión de roles, inventario de embarcaciones, logs de auditoría y alta/bloqueo de usuarios.
- Página interactiva de historia del club (`historia.html`) con línea de tiempo y narrativa del club.
- Formulario multilenguaje de contacto (`contacto.html`) integrado en Español y Euskera.
- Flujos de autenticación completa (`login.html`), alta de usuarios (`registro.html`) y recuperación de contraseña (`solicitar-reset.html`).
- Integración nativa a través de webhooks de automatización con `n8n` para todo el procesamiento dinámico y bases de datos.
- Script de construcción y empaquetado de producción (`build.js`).
