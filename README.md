# Club de Remo de Veteranos de AIZBURUA - Sistema de Análisis y Gestión

Este repositorio contiene la aplicación web del **Club de Remo de Veteranos de AIZBURUA**, un sistema de análisis estratégico y gestión deportiva adaptado para remeros, entrenadores y administradores. 

La plataforma está diseñada con una estética premium, moderna y de alto rendimiento (tema oscuro con acentos dorados y rojos), utilizando un diseño responsivo adaptado tanto para dispositivos móviles como para pantallas de escritorio.

---

## 📂 Estructura del Proyecto

El proyecto está construido utilizando HTML5, Tailwind CSS (a través de CDN interactivo y dinámico) y Vanilla JavaScript. No requiere frameworks pesados como React o Angular, lo que garantiza una velocidad de carga óptima y un despliegue inmediato.

### Archivos de la Aplicación (HTML)

*   **`index.html`**: Página principal y Landing Page del Club. Incluye la presentación del equipo, patrocinadores, últimas noticias, accesos rápidos a los portales y el pie de página unificado con el indicador de versión `V1.3.0`.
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

### 2. Autenticación, Registro y Seguridad
Estos flujos manejan la verificación y gestión de accesos al sistema.

*   **Inicio de Sesión (Login)**
    *   **Webhook**: `POST https://appia.mi-lab.es/webhook/login`
    *   **Origen**: `login.html` y modal de acceso rápido en `index.html`.
    *   **Payload (JSON)**: `{ "email": "usuario@ejemplo.com", "password": "password123" }`
    *   **Códigos de Respuesta**:
        *   `EXITOSO`: Redirige al panel correspondiente basado en el rol asignado.
        *   `USUARIO_NO_ENCONTRADO`: Muestra error de usuario no encontrado.
        *   `CONTRASEÑA_INCORRECTA`: Muestra error de contraseña incorrecta.
        *   `CUENTA_BLOQUEADA_INTENTOS`: Muestra aviso de cuenta bloqueada por intentos fallidos con enlace para solicitar restablecimiento.
        *   `CUENTA_BLOQUEADA_ADMIN`: Muestra mensaje específico indicando que la cuenta ha sido bloqueada por un administrador del club.
    *   **Descripción**: Verifica las credenciales. Al recibir la respuesta del webhook, el sistema redirige al usuario al panel correspondiente (remero, entrenador o administrador) basándose en el rol asignado por n8n o gestiona el error según el código recibido.

*   **Registro de Usuarios (Alta)**
    *   **Webhook**: `POST https://appia.mi-lab.es/webhook/registro`
    *   **Origen**: `registro.html`
    *   **Payload (JSON)**: `{ "nombre": "...", "email": "...", "password": "...", "peso": 75, "altura": 180, "nacimiento": "1990-01-01" }`
    *   **Descripción**: Registra una nueva cuenta de remero en el sistema a través de n8n.

*   **Recuperación de Contraseña (Reset)**
    *   **Webhook**: `POST https://appia.mi-lab.es/webhook/solicitar-reset`
    *   **Origen**: `solicitar-reset.html`
    *   **Payload (JSON)**: `{ "email": "correo@ejemplo.com" }`
    *   **Descripción**: Solicita un enlace o instrucción de restablecimiento para la contraseña del usuario.

---

### 3. Panel de Control del Remero
Los remeros consultan sus datos e introducen registros que son procesados e historificados en la base de datos a través de n8n.

*   **Carga de Métricas y Datos del Remero**
    *   **Webhook**: `POST https://appia.mi-lab.es/webhook/dashboard-remero`
    *   **Origen**: `dashboard-remero.html` (al cargar)
    *   **Payload (JSON)**: `{ "email": "correo-usuario@ejemplo.com" }`
    *   **Descripción**: n8n devuelve todo el perfil del remero, incluyendo test de ergómetro de 2000m, vatios, peso, historial de entrenamientos, asistencia y regatas planificadas para renderizar los gráficos con D3/Recharts.

*   **Registro Diario de Peso**
    *   **Webhook**: `POST https://appia.mi-lab.es/webhook/registrar-peso`
    *   **Origen**: `dashboard-remero.html`
    *   **Payload (JSON)**: `{ "email": "...", "peso": 78.5, "fecha": "2026-07-15" }`
    *   **Descripción**: Registra el peso actual para el seguimiento de la composición corporal del atleta.

*   **Asistencia y Convocatorias (Confirmar / RSVP)**
    *   **Webhook**: `POST https://appia.mi-lab.es/webhook/confirmar-asistencia` y `POST https://appia.mi-lab.es/webhook/asistencia`
    *   **Origen**: `dashboard-remero.html` (y mandos de entrenador/admin)
    *   **Payload (JSON)**: `{ "email": "...", "sesionId": "...", "asistencia": "confirmado"|"ausente" }`
    *   **Descripción**: Sincroniza la asistencia confirmada o la justificación de ausencia de un remero a entrenamientos y regatas específicas.

*   **Registro de Sesiones de Entrenamiento**
    *   **Webhook**: `POST https://appia.mi-lab.es/webhook/entrenamiento`
    *   **Origen**: `dashboard-remero.html`
    *   **Payload (JSON)**: `{ "email": "...", "tipo": "ergometro"|"agua", "duracion": 60, "watts": 280, "fecha": "..." }`
    *   **Descripción**: Registra los entrenamientos individuales realizados fuera de las sesiones grupales.

---

### 4. Paneles de Entrenador y Administrador
Permiten la gestión colectiva del club, diseño de alineaciones de las traineras (bancadas) y control de usuarios.

*   **Carga de Datos Colectivos (Entrenador)**
    *   **Webhook**: `POST https://appia.mi-lab.es/webhook/dashboard-entrenador`
    *   **Origen**: `dashboard-entrenador.html`
    *   **Descripción**: Devuelve la lista completa de la plantilla de remeros, sus promedios, asistencias grupales y regatas activas.

*   **Actualización de Niveles Técnicos**
    *   **Webhook**: `POST https://appia.mi-lab.es/webhook/actualizar-nivel-tecnico`
    *   **Origen**: `dashboard-entrenador.html` / `dashboard-admin.html`
    *   **Payload (JSON)**: `{ "remeroId": "...", "nivelTecnico": "A"|"B"|"C" }`
    *   **Descripción**: n8n actualiza la clasificación técnica del remero evaluada por el cuerpo técnico.

*   **Gestión y Configuración de la Bancada (Alineación de la Trainera)**
    *   **Webhook**: `POST https://appia.mi-lab.es/webhook/bancada`
    *   **Origen**: `dashboard-entrenador.html` / `dashboard-admin.html`
    *   **Payload (JSON)**: `{ "regataId": "...", "alineacion": { "babor": [...], "estribor": [...], "patron": "..." } }`
    *   **Descripción**: Envía la configuración exacta de los remeros posicionados en cada bancada (babor/estribor) y el patrón para una regata específica para que n8n la almacene y se refleje en tiempo real en los paneles.

*   **Administración Avanzada (Alta y Bloqueo)**
    *   **Webhooks**: 
        *   `POST https://appia.mi-lab.es/webhook/alta-remero` (Creación manual de perfiles de remeros con campos: `nombre`, `email`, `altura`, `anios_previos`, `nivel_tecnico`, `calidad_entrenamiento`, `temporada`, `nacimiento` y `posicion` [Babor, Estribor, Patron, Babor y Estribor, Nuevo])
        *   `POST https://appia.mi-lab.es/webhook/bloquear-usuario` (Suspender cuenta)
        *   `POST https://appia.mi-lab.es/webhook/desbloquear-usuario` (Activar cuenta)
    *   **Origen**: `dashboard-admin.html`
    *   **Descripción**: Lógica del panel de administración para el control de accesos de la plantilla y altas corporativas directas.

---

## 📈 Últimas Mejoras y Actualizaciones Visuales

Recientemente hemos optimizado la interfaz y usabilidad de los paneles de usuario:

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

