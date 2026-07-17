<#
.SYNOPSIS
    Incrementa la versión del proyecto de forma coherente en todos los archivos.
.DESCRIPTION
    Actualiza la versión en package.json, index.html y los tableros HTML, README.md y añade una sección en CHANGELOG.md.
.PARAMETER Type
    El tipo de incremento de versión semántica a realizar: Major, Minor o Patch. Por defecto es Patch.
.PARAMETER Version
    Una versión explícita (ej. 1.0.1) que anula el incremento automático.
.EXAMPLE
    .\bump_version.ps1 -Type Minor
.EXAMPLE
    .\bump_version.ps1 -Version 1.2.0
#>

param (
    [ValidateSet('Major', 'Minor', 'Patch')]
    [string]$Type = 'Patch',

    [string]$Version
)

$ErrorActionPreference = 'Stop'

# 1. Obtener rutas de archivos
$PSScriptRoot = Get-Location
$PackageJsonPath = Join-Path $PSScriptRoot "package.json"
$ReadmePath = Join-Path $PSScriptRoot "README.md"
$ChangelogPath = Join-Path $PSScriptRoot "CHANGELOG.md"

Write-Host "Iniciando proceso de incremento de versión..." -ForegroundColor Cyan

# Validar existencia de package.json
if (-not (Test-Path $PackageJsonPath)) {
    throw "No se encontró el archivo package.json en la raíz del proyecto."
}

# 2. Leer versión actual
$PackageJson = Get-Content -Raw -Path $PackageJsonPath | ConvertFrom-Json
$OldVersion = $PackageJson.version
Write-Host "Versión actual detectada en package.json: $OldVersion" -ForegroundColor Gray

# 3. Calcular nueva versión
$NewVersion = ""
if (-not [string]::IsNullOrWhiteSpace($Version)) {
    # Validar formato SemVer explícito
    if ($Version -notmatch '^\d+\.\d+\.\d+$') {
        throw "La versión proporcionada '$Version' no tiene un formato válido (SemVer: X.Y.Z)."
    }
    $NewVersion = $Version
} else {
    # Parsear versión actual
    if ($OldVersion -notmatch '^(\d+)\.(\d+)\.(\d+)$') {
        throw "La versión actual '$OldVersion' en package.json no tiene el formato esperado X.Y.Z."
    }
    
    $Major = [int]$Matches[1]
    $Minor = [int]$Matches[2]
    $Patch = [int]$Matches[3]

    switch ($Type) {
        'Major' {
            $Major++
            $Minor = 0
            $Patch = 0
        }
        'Minor' {
            $Minor++
            $Patch = 0
        }
        'Patch' {
            $Patch++
        }
    }
    $NewVersion = "$Major.$Minor.$Patch"
}

Write-Host "Nueva versión a aplicar: $NewVersion" -ForegroundColor Green

# 4. Actualizar package.json
Write-Host "Actualizando package.json..." -ForegroundColor Gray
$PackageJsonContent = Get-Content -Raw -Path $PackageJsonPath
$PackageJsonContent = $PackageJsonContent -replace ('"version"\s*:\s*"' + [regex]::Escape($OldVersion) + '"'), `
    ('"version": "' + $NewVersion + '"')
Set-Content -Path $PackageJsonPath -Value $PackageJsonContent -NoNewline

# 5. Actualizar archivos HTML
Write-Host "Actualizando archivos HTML..." -ForegroundColor Gray
$HtmlFiles = Get-ChildItem -Path $PSScriptRoot -Filter "*.html" -Recurse -ErrorAction SilentlyContinue | 
             Where-Object { $_.FullName -notmatch '(?i)\\dist\\' -and $_.FullName -notmatch '(?i)\\node_modules\\' }

# Regex para detectar el indicador de versión en el pie de página
# Busca <span ... bg-red-500 animate-pulse"></span> seguido de opcionalmente espacios y V + números.
$HtmlVersionRegex = '(<span\s+class="[^"]*bg-red-500\s+animate-pulse"[^>]*><\/span>\s*)V\d+\.\d+(?:\.\d+)?'

foreach ($File in $HtmlFiles) {
    $Content = Get-Content -Raw -Path $File.FullName
    if ($Content -match $HtmlVersionRegex) {
        $NewContent = $Content -replace $HtmlVersionRegex, ('${1}V' + $NewVersion)
        Set-Content -Path $File.FullName -Value $NewContent -NoNewline
        Write-Host "  Actualizado: $($File.Name)" -ForegroundColor DarkGray
    }
}

# 6. Actualizar README.md
if (Test-Path $ReadmePath) {
    Write-Host "Actualizando README.md..." -ForegroundColor Gray
    $ReadmeContent = Get-Content -Raw -Path $ReadmePath
    
    # Reemplazar la versión en el formato `V1.0` o `V1.0.0`
    $ReadmeVersionRegex = '`V\d+\.\d+(?:\.\d+)?`'
    if ($ReadmeContent -match $ReadmeVersionRegex) {
        $ReadmeContent = $ReadmeContent -replace $ReadmeVersionRegex, ('`V' + $NewVersion + '`')
        Set-Content -Path $ReadmePath -Value $ReadmeContent -NoNewline
        Write-Host "  README.md actualizado correctamente." -ForegroundColor DarkGray
    }
}

# 7. Actualizar CHANGELOG.md
if (Test-Path $ChangelogPath) {
    Write-Host "Actualizando CHANGELOG.md..." -ForegroundColor Gray
    $ChangelogContent = Get-Content -Raw -Path $ChangelogPath
    $Today = Get-Date -Format "yyyy-MM-dd"
    
    # Preparar el nuevo bloque de versión
    $ChangelogHeader = "## [$NewVersion] - $Today"
    $NewSection = @"
$ChangelogHeader

### Añadido
- 

### Cambiado
- 

### Corregido
- 
"@

    # Insertar el nuevo bloque antes de la sección de la versión anterior (buscando el primer ## [ o ## )
    $ChangelogRegex = '(?ms)(##\s+\[\d+\.\d+\.\d+\].*)'
    if ($ChangelogContent -match $ChangelogRegex) {
        $ChangelogContent = $ChangelogContent -replace $ChangelogRegex, "$NewSection`n`n`n`${1}"
        Set-Content -Path $ChangelogPath -Value $ChangelogContent -NoNewline
        Write-Host "  CHANGELOG.md preparado para la versión $NewVersion." -ForegroundColor DarkGray
    } else {
        Write-Host "  No se encontró el patrón de versiones en CHANGELOG.md para auto-insertar. Agrégalo manualmente." -ForegroundColor Yellow
    }
}

Write-Host "¡Incremento de versión completado exitosamente a la v$NewVersion!" -ForegroundColor Green
