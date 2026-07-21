# Copias de Seguridad de Flujos de n8n (Backups)

Este directorio está diseñado para almacenar de manera centralizada las copias de seguridad (en formato JSON) de todos tus flujos de trabajo de **n8n** utilizados en el Club de Remo Aizburua.

## ¿Cómo guardar un flujo aquí?
1. En tu editor de **n8n**, abre el flujo que deseas respaldar.
2. Haz clic en el menú de opciones (tres puntos o el botón de exportar) y selecciona **Export** (o descarga el archivo JSON).
3. Guarda el archivo `.json` exportado dentro de esta carpeta (por ejemplo: `login-webhook.json`, `bancada-webhook.json`, etc.).
4. Realiza un `git commit` y súbelo (`git push`) a tu repositorio de GitHub. ¡Listo! Ya tienes tu copia de seguridad a salvo en la nube.

---

## ¿Cómo afecta esto a Vercel?

Por defecto, cada vez que subes cambios a tu repositorio de GitHub, Vercel detecta la actualización y realiza un nuevo despliegue (*deploy*). 

Para evitar cualquier impacto negativo, hemos realizado las siguientes configuraciones:

1. **`.vercelignore` creado**: Hemos añadido la carpeta `n8n/` a este archivo. Esto le indica a Vercel que **ignore por completo esta carpeta** a la hora de subir el código para compilar. No se desplegará en producción ni ocupará espacio.
2. **Cómo evitar que Vercel inicie un despliegue innecesario (Opcional)**:
   Si solo subes una copia de seguridad de n8n y no quieres que Vercel se tome la molestia de re-compilar la web, puedes configurar el comando de **"Ignored Build Step"** directamente en el panel de control de tu proyecto en Vercel:
   - Ve a **Settings (Configuración)** > **Git**.
   - Busca la sección **Ignored Build Step**.
   - Selecciona **Custom** e introduce el siguiente comando:
     ```bash
     git diff --quiet HEAD^ HEAD -- . ':!n8n'
     ```
     *¿Qué hace este comando?* Le dice a Vercel que si los únicos cambios del último commit están dentro de la carpeta `n8n/`, cancele automáticamente el proceso de construcción (*Build*) porque no hay cambios en la aplicación web.

¡De esta manera tienes tu código web y tus integraciones de n8n totalmente centralizados, seguros y sin interferencias!
