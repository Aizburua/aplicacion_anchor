---
name: desarrollo-web-estatico
description: Guía técnica para crear páginas web estructuradas y dinámicas utilizando HTML5 semántico, Tailwind CSS y Vanilla JavaScript con arquitectura modular.
---

# Desarrollo Web Estático (HTML + Tailwind CSS + JS)

Esta habilidad proporciona directrices y reglas técnicas claras para programar páginas web estáticas modernas, dinámicas, accesibles y optimizadas sin necesidad de frameworks pesados de backend.

## Cuándo usar esta habilidad

- Al crear prototipos rápidos o sitios web de una o varias páginas estáticas.
- Al integrar estilos con Tailwind CSS y añadir interactividad fluida con Vanilla JavaScript.
- Al optimizar la estructura de archivos, el SEO y la accesibilidad de un frontend clásico.

## Estructura Recomendada del Proyecto

Para mantener el código ordenado y modular, la estructura de archivos debe seguir este patrón:

```text
/
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── main.js
│       └── modules/
│           └── helper.js
└── components/
    └── (ej. templates, SVGs u otros recursos HTML estáticos)
```

## Reglas de Codificación y Mejores Prácticas

### 1. HTML5 Semántico y Accesibilidad (a11y)

- Utiliza siempre elementos semánticos estándar: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`. Evita el anidamiento excesivo de `<div>`.
- Todo elemento interactivo (botones, enlaces, inputs) debe tener etiquetas descriptivas claras y, si no es nativo, atributos ARIA (ej. `aria-expanded`, `aria-label`).
- Asegura que el foco del teclado (`outline-none focus:ring-2 ...`) sea claramente visible en todo momento.

### 2. Estilización con Tailwind CSS

- Utiliza la integración por CDN recomendada para desarrollo rápido añadiendo el script oficial en el `<head>`:
  `<script src="https://cdn.tailwindcss.com"></script>`
- Si la lógica del diseño requiere componentes complejos, extrae clases comunes o declara estilos personalizados en un archivo `style.css` usando `@layer utilities` o `@layer components` si es Tailwind v3, o extensiones CSS nativas si es Tailwind v4.
- Agrupa las clases de forma lógica en el HTML (ej. tamaño/posición, bordes/sombras, colores, interactividad/hover, responsive).

### 3. Vanilla JavaScript Modular y Limpio

- Mantén el JavaScript separado en módulos lógicos en la carpeta `/assets/js/modules/`.
- Evita la contaminación del ámbito global. Exporta e importa funciones explícitamente y usa un cargador principal como `main.js` inicializado mediante el evento `DOMContentLoaded`.
- Usa programación defensiva al interactuar con el DOM: verifica siempre la existencia de un elemento con `querySelector` antes de asignarle oyentes de eventos (`addEventListener`).
- Implementa el manejo de estados de forma simple y reactiva, evitando modificar directamente strings HTML masivos si se pueden usar templates o elementos creados con `document.createElement`.

### 4. SEO

- Cada página HTML debe incluir un único título descriptivo `<title>`, metadatos `<meta name="description">` y una estructura jerárquica con un único encabezado principal `<h1>`.

## Ejemplos de Estructura de Código

### HTML Base (`index.html`)

```html
<!DOCTYPE html>
<html lang="es" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Título Descriptivo y Premium</title>
  <meta name="description" content="Descripción optimizada para SEO y buscadores.">
  
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            brand: {
              50: '#f5f7ff',
              500: '#3b82f6',
              900: '#1e3a8a',
            }
          }
        }
      }
    }
  </script>
</head>
<body class="bg-slate-50 text-slate-800 flex flex-col min-h-screen">
  <header class="bg-white border-b border-slate-200">
    <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <a href="#" class="font-bold text-xl text-brand-900">Logo</a>
    </nav>
  </header>

  <main class="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
    <h1>Funcionalidad Clave del Sitio</h1>
  </main>

  <footer class="bg-slate-900 text-slate-400 py-8">
    <div class="max-w-7xl mx-auto px-4 text-center">
      <p>&copy; 2026 Compañía. Todos los derechos reservados.</p>
    </div>
  </footer>

  <!-- Entry Script -->
  <script type="module" src="./assets/js/main.js"></script>
</body>
</html>
```
