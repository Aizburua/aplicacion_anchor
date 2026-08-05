# Changelog

Todos los cambios notables en este proyecto serán documentados en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/)
y este proyecto se adhiere a [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.5.0] - 2026-08-05

### Añadido
- **Persistencia Visual de Asistencia en Regatas Finalizadas**: La confirmación de asistencia del remero ("✅ SÍ ASISTIRÉ" / "❌ NO ASISTIRÉ") se mantiene visible mediante badges de estado incluso tras haber pasado la regata, en lugar de mostrar un guion neutro.
- **Visualización de Notas en Gráfica de Pesaje**: Tooltip emergente (hover) en `lineChart` y `modalWeightChart` para mostrar notas u observaciones del pesaje directamente sobre la gráfica.
- **Documentación Técnica de Flujos en README.md**: Incorporación de la Sección 6 en la documentación detallando el funcionamiento de los flujos automáticos de n8n (`Recordatorio_Peso`, `Recordatorio_Asistencia` y `Recordatorio_Asistencia_Entrenamientos`).

### Cambiado
- **Carga Dinámica de Temporada Activa**: Eliminación de la temporada fija "2026" hardcodeada en `loadTrainerDashboardData()`. El sistema carga la temporada actual activa en curso devuelta por el backend de manera dinámica, consultando históricas solo por interacción explícita del usuario.
- **Simplificación de la Consola de Administración**: Eliminación del módulo duplicado de `GESTIÓN DE ENTRENAMIENTOS` en `dashboard-admin.html`. La programación de entrenamientos queda exclusivamente en el panel de Equipo/Entrenador, manteniendo la administración limpia y enfocada a usuarios, logs, avisos y embarcaciones.
- **Renombrado de Sección de Asistencia**: El título del bloque de asistencia de regatas pasa a ser **"ASISTENCIA Y CONVOCATORIAS A REGATAS"** (`data-text-es`) / **"ASISTENTZIA ETA ESTROPADETAKO DEIALDIAK"** (`data-text-eu`) en `dashboard-admin.html` (pestaña Equipo) y `dashboard-entrenador.html`.
- **Actualización de Navegación Pública (CONTACTO)**: Reemplazo del enlace "CLUB" por **"CONTACTO"** (`data-text-es="CONTACTO"` / `data-text-eu="HARREMANA"`) en la barra de navegación de todas las páginas públicas de acceso y registro.

## [1.4.0] - 2026-08-01

### Añadido
- **Módulo de Próximos Entrenamientos en Vista de Remero**: Nueva sección "PRÓXIMOS ENTRENAMIENTOS" de ancho completo en la pestaña "Mis Datos" (`dashboard-remero.html`, `dashboard-entrenador.html`, `dashboard-admin.html`) que permite a los deportistas responder mediante botones de confirmación rápido.
- **Desglose Interactivo de Asistencia en Entrenamientos**: Menú desplegable dinámico para el cuerpo técnico que lista los nombres de los remeros clasificados según su estado de confirmación ("✓ Sí: N", "✗ No: N", "? Sin responder: N").
- **Robustez en Parsing de Datos**: Mapeo y procesamiento robusto de los nombres de la plantilla a cada lista de confirmación de asistencia, resolviendo casos donde los nombres vengan como strings o dentro de objetos JSON.

## [1.3.0] - 2026-07-26

### Añadido
- **Nueva Columna "Total Accesos"**: Columna dedicada en la tabla de *Registro de Accesos* del panel de administración (`dashboard-admin.html`) para visualizar dinámicamente la propiedad `total_accesos` de los usuarios.

### Cambiado
- **Contraste y Diferenciación Visual en Encabezados**: Rediseño de los encabezados (`<thead>`) de las tablas de usuarios y registro de accesos en `dashboard-admin.html` con fondo oscuro (`bg-[#18181c]`), borde inferior dorado (`border-b-2 border-yellow-500/50`) y tipografía dorada en negrita (`text-yellow-400 font-black`).
- **Formateo y Persistencia de Último Acceso**: Optimización de la función de formateo de fechas de *Último Acceso* para soportar múltiples formatos de fecha/ISO y almacenamiento local de marcas temporales en `login.html`.

## [1.2.0] - 2026-07-24

### Añadido
- **Control de Borrado por Autor en Entrenadores**: Restricción visual del botón de borrado de comunicados en `dashboard-entrenador.html` para que solo se muestre si el autor del aviso coincide con el usuario en sesión.
- **Acceso de Administración Global**: Permiso global para el rol Administrador en `dashboard-admin.html` para borrar cualquier aviso sin restricción de autoría.
- **Payload de Borrado Enriquecido**: Envío de `solicitante_nombre` y `solicitante_rol` (`"Entrenador"` o `"Admin"`) en la petición a `POST https://appia.mi-lab.es/webhook/borrar-aviso`.
- **Gestión Defensiva de Errores (403 Forbidden)**: Mensaje de error estilizado y emergente en rojo `#e6231e` en Español y Euskera si la petición de borrado devuelve un estado `403`.

## [1.1.0] - 2026-07-21

### Añadido
- **Menú desplegable de usuario**: Menú interactivo en el encabezado con opciones multilenguaje (Español/Euskera) para "Cambiar Contraseña" y "Cerrar Sesión".
- **Modal de cambio de contraseña**: Diálogo modal flotante (`#password-change-modal`) con desenfoque de fondo y transiciones.
- **Reportes deportivos 2026 (Plentzia)**: Documentos de informe oficial y estudio de optimización táctica para la Regata de Plentzia en `/public/informes/2026/`.

## [1.0.1] - 2026-07-17

### Corregido

- **Redirección de administrador**: El webhook de login devolvía el rol en minúsculas (`"admin"`), pero la comparación en `login.html` era sensible a mayúsculas (`"Admin"`), lo que causaba una redirección incorrecta al panel de remeros. Se normalizó la comparación de roles para que sea insensible a mayúsculas/minúsculas y se añadió soporte de validación por `usuario_id` como alternativa en el panel de administración cuando no existe `remero_record_id`.
- **Sistema de avisos sin contenido**: Corregidas las inconsistencias en la inicialización del sistema de avisos que utiliza `localStorage` (clave `club_remo_avisos`). Se unificaron los métodos de renderizado y se añade una pre-carga de avisos por defecto cuando el navegador no tiene datos almacenados, con soporte de traducción multilenguaje (Español/Euskera) en todos los paneles (`dashboard-remero.html`, `dashboard-entrenador.html`, `dashboard-admin.html`).

## [1.0.0] - 2026-07-17

### Añadido

- Landing page principal e interactiva (`index.html`) con visualización de tripulación, noticias y pie de página unificado.
- Panel privado del remero (`dashboard-remero.html`) con métricas individuales, gráficos de ergómetro en D3/Recharts, registro diario de peso y control de asistencia.
- Panel técnico del entrenador (`dashboard-entrenador.html`) con panel de control de tripulaciones, asignación de bancadas interactiva y promedios colectivos.
- Panel administrativo (`dashboard-admin.html`) para la gestión de roles, inventario de embarcaciones, logs de auditoría y alta/bloqueo de usuarios.
- Página interactiva de historia del club (`historia.html`) con línea de tiempo y narrativa del club.
- Formulario multilenguaje de contacto (`contacto.html`) integrado en Español y Euskera.
- Flujos de autenticación completa (`login.html`), alta de usuarios (`registro.html`) y recuperación de contraseña (`solicitar-reset.html`).
- Integración nativa a través de webhooks de automatización con `n8n` para todo el procesamiento dinámico y bases de datos.
- Script de construcción y empaquetado de producción (`build.js`).
