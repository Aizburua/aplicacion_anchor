# Changelog

Todos los cambios notables en este proyecto serán documentados en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/)
y este proyecto se adhiere a [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
