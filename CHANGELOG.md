# Changelog

Todos los cambios notables en este proyecto serán documentados en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/)
y este proyecto se adhiere a [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
