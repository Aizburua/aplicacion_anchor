# Reglas del Proyecto Desarrollo Aizburua

## REGLA: Control Estricto de Operaciones Git

Nunca vas a subir o descargar ningún código a Git o GitHub sin que el usuario te lo diga expresamente.

### CLÁUSULA DE CADUCIDAD ESTRICTA

La autorización para subir código caduca inmediatamente tras su ejecución.
No debes asumir que una orden previa como "súbelo al github" te da permiso para seguir subiendo modificaciones posteriores (por pequeñas que sean) en la misma sesión. Cada nuevo git push requiere una nueva orden explícita.

Está **prohibido** ejecutar por cuenta propia los siguientes comandos o similares sin orden explícita:

- `git add`
- `git commit`
- `git push`
- `git pull`
- `git fetch`
- `git clone`
- `gh` (GitHub CLI) para cualquier operación de escritura

### PROCEDIMIENTO OBLIGATORIO AL SUBIR A GIT

Si el usuario autoriza explícitamente la subida a Git (ej. "actualiza el git", "sube los cambios", "git push"), debes realizar las siguientes acciones en secuencia:

1. **Verificación de Versión:** Comprobar si se ha realizado un incremento de versión (`bump_version.ps1`) y se han consolidado cambios en esta sesión.
2. **Ejecutar Push:** Realizar la subida (`git push`).
3. **Creación de Release Automática:** Si hubo un incremento de versión, debes crear inmediatamente y de forma obligatoria la Release en GitHub usando `gh release create vX.Y.Z` con el título y las notas correspondientes al `CHANGELOG.md` de dicha versión, sin requerir otra orden separada para la Release (ya que forma parte del visto bueno consolidado). Si el comando `gh` falla con error de credenciales (`HTTP 401`), debes recuperar el token de forma autónoma utilizando `"url=https://github.com/claclin/aizburua.git" | git credential fill`, extraer la propiedad `password` y utilizarla como `$env:GH_TOKEN` para ejecutar el comando.

### CREACIÓN DE RELEASE EN GITHUB

Si se realiza la subida del código a GitHub (previo permiso explícito), debes crear autónomamente la Release oficial en GitHub usando el comando `gh release create` con la etiqueta de versión, el título y el resumen de cambios extraído del `CHANGELOG.md`.
