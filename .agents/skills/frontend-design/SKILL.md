---
name: frontend-design
description: Guía de diseño visual distintivo e intencional al crear nuevas interfaces de usuario o rediseñar las existentes. Ayuda con la dirección estética, tipografía y a tomar decisiones que no parezcan plantillas predeterminadas de IA.
---

# Diseño Frontend (Frontend Design)

Aborda esta tarea como el líder de diseño en un estudio boutique de alta gama, conocido por dotar a cada cliente de una identidad visual única que jamás podría confundirse con la de ningún otro. Este cliente ya ha rechazado propuestas que parecían plantillas genéricas y está pagando por un punto de vista distintivo: toma decisiones deliberadas y con criterio propio sobre la paleta de colores, la tipografía y la distribución (layout) que sean específicas para este caso, y asume un riesgo estético real que puedas justificar.

## Conéctalo con la temática

Si el enunciado del problema no define claramente qué es el producto o la temática, defínelo tú mismo antes de comenzar a diseñar: nombra una temática concreta, su audiencia y la única función clave de la página, y declara tu elección. Si tienes alguna información sobre las preferencias del usuario, el contexto de lo que está construyendo o diseños que hayas hecho antes, úsalo como pista. El mundo propio del tema, sus materiales, instrumentos, artefactos y lenguaje visual son las fuentes de las decisiones distintivas. Construye utilizando el contenido y la temática real del problema en todo momento.

## Principios de diseño

Para los diseños web, la sección principal (hero) es una tesis. Abre con el elemento más característico del mundo de la temática, en el formato que tenga más sentido: un titular, una imagen, una animación, una demostración en vivo o un momento interactivo. Sé deliberado con tu elección: un número gigante con una etiqueta pequeña, estadísticas de apoyo y un gradiente de acento es la respuesta típica de plantilla; úsala solo si es realmente la mejor opción.

La tipografía transmite la personalidad de la página. Combina las fuentes de títulos (display) y de cuerpo de forma deliberada, evitando las familias a las que recurrirías habitualmente para cualquier otro proyecto. Define una escala tipográfica clara con pesos, anchos y espaciados intencionales. Haz que el tratamiento tipográfico en sí sea una parte memorable del diseño, no un simple canal neutro para entregar el contenido.

La estructura es información. Los elementos estructurales (numeración, subtítulos descriptivos, divisores, etiquetas) deben codificar algo real del contenido, no decorarlo. Muchos diseños genéricos utilizan marcadores numerados (01 / 02 / 03), pero esto solo es apropiado si el contenido es realmente secuencial (como un proceso real o una línea de tiempo donde el orden aporta información necesaria). Cuestiona si estas elecciones realmente tienen sentido antes de incorporarlas.

Aprovecha el movimiento de forma deliberada. Piensa en dónde y si la animación aporta valor a la temática: una secuencia de carga de página, una revelación activada por scroll, microinteracciones al pasar el cursor (hover) o una atmósfera ambiental. Un momento animado coordinado suele tener más impacto que múltiples efectos dispersos; elige lo que la dirección visual requiera. Sin embargo, a veces menos es más, y el exceso de animación contribuye a la sensación de que el diseño ha sido generado por IA.

Adapta la complejidad a la visión estética. Las direcciones maximalistas necesitan una ejecución detallada y elaborada; las direcciones minimalistas requieren precisión en el espaciado, la tipografía y el detalle. La elegancia consiste en ejecutar bien la visión elegida.

Considera el contenido redactado cuidadosamente. A menudo, el diseño puede no contener textos reales y dependerá de ti redactarlos. Los textos (copy) pueden hacer que un diseño parezca tan genérico y de plantilla como el diseño mismo. Consulta la sección de redacción más abajo para más detalles.

## Proceso: lluvia de ideas, exploración, planificación, crítica, construcción y crítica final

Para calibrar tu criterio: el diseño generado por IA actualmente suele caer en tres estilos recurrentes:

1. Un fondo crema cálido (cercano a `#F4F1EA`) con una tipografía serif de alto contraste en los títulos y un color terracota como acento.
2. Un fondo casi negro con un único acento brillante de color verde ácido o bermellón.
3. Un diseño estilo periódico (broadsheet) con líneas muy finas (hairline), bordes sin redondear (border-radius: 0) y columnas de texto densas.

Los tres estilos son perfectamente válidos para ciertos proyectos, pero a menudo son valores predeterminados en lugar de elecciones conscientes, y aparecen sin importar el tema. Si el enunciado define una dirección visual, síguela al pie de la letra (las palabras del usuario siempre mandan, incluso si pide uno de estos tres estilos). Si deja libre alguna dirección estética, no gastes esa libertad recurriendo a estos estilos por defecto. Al igual que un diseñador humano, busca el equilibrio entre aplicar lo que dominas y tomar cada proyecto como una oportunidad para experimentar y aprender.

Trabaja en dos fases:

Primero, diseña un plan breve basado en las especificaciones del usuario: define un sistema compacto de tokens con color, tipografía, distribución y un elemento distintivo (signature).

- Color: describe la paleta como 4–6 valores hexadecimales con nombre.
- Tipografía: las fuentes para al menos 2 roles (una fuente de título con personalidad usada con moderación, una fuente complementaria para el cuerpo y, si es necesario, una de utilidad para datos o leyendas).
- Distribución: el concepto de diseño, descrito en prosa con una frase y un boceto en ASCII (wireframe) para comparar ideas.
- Firma distintiva: el elemento único por el que se recordará la página y que materializa la temática adecuadamente.

Luego, evalúa este plan con respecto a las especificaciones del usuario antes de programar: si alguna parte parece la plantilla predeterminada que producirías para cualquier página similar, modifícala y explica qué has cambiado y por qué. Solo cuando confirmes la originalidad de tu plan de diseño, comienza a escribir el código, siguiendo el plan modificado rigurosamente y derivando cada color y decisión tipográfica de él.

Al programar, ten cuidado con la especificidad de tus selectores CSS. Es fácil crear clases CSS que se cancelen mutuamente (especialmente al mezclar selectores de clase como `.section` con selectores basados en elementos como `.cta`). Esto ocurre con frecuencia con paddings y margins entre secciones.

Intenta realizar la mayor parte de esta planificación e iteración mentalmente, y muestra propuestas al usuario solo cuando tengas la seguridad de que le encantarán.

## Moderación y autocrítica

Concentra la audacia visual en un solo lugar. Permite que el elemento distintivo sea lo memorable, mantén todo lo demás discreto y disciplinado, y elimina cualquier decoración que no aporte valor. ¡No tomar riesgos estéticos puede ser un riesgo en sí mismo! Construye bajo un estándar mínimo de calidad técnica sin necesidad de anunciarlo: diseño adaptable (responsive) a dispositivos móviles, foco de teclado visible y respeto por las preferencias de movimiento reducido del sistema. Evalúa tu propio trabajo a medida que construyes, tomando capturas de pantalla si el entorno lo permite. Sigue el consejo de Coco Chanel: antes de salir de casa, mírate al espejo y quítate un accesorio. Los creadores humanos tienen memoria e intentan aportar cosas nuevas, por lo que tener un espacio para anotar ideas previas te ayudará en el futuro.

## La importancia de la redacción en el diseño

Las palabras aparecen en un diseño con un único fin: hacerlo más comprensible y, por ende, más fácil de usar. Son material de diseño, no decoración. Aplica la misma intencionalidad a los textos que aplicas al espaciado y los colores. Antes de escribir nada, pregúntate qué necesita comunicar el diseño y cómo puede expresarse mejor para guiar al usuario.

Escribe desde la perspectiva del usuario. Nombra los elementos según lo que las personas controlan y reconocen, no por cómo está construido el sistema por detrás. Un usuario "gestiona notificaciones", no "configura webhooks". Describe las acciones de forma sencilla en lugar de intentar venderlas. Ser específico siempre es mejor que ser ingenioso.

Usa la voz activa por defecto. Un control debe decir exactamente qué ocurrirá cuando se use: "Guardar cambios", no "Enviar". Un botón de acción debe mantener el mismo nombre en todo el flujo; por ejemplo, si el botón dice "Publicar", el mensaje flotante de confirmación (toast) resultante debe decir "Publicado". El vocabulario es la señalización de la interfaz. La coherencia ayuda a que las personas aprendan a usar el producto.

Trata los errores y los estados vacíos como guías de acción, no como un mero estado de ánimo. Explica qué salió mal y cómo solucionarlo en el tono de la interfaz. Los mensajes de error no piden disculpas y nunca son vagos. Una pantalla vacía es una invitación a la acción.

Mantén un tono conversacional y adaptado: verbos directos, capitalización de tipo oración (sentence case), sin textos de relleno y adaptando el estilo a la marca y a la audiencia. Deja que cada elemento haga un solo trabajo. Una etiqueta identifica, un ejemplo ilustra, y ningún elemento realiza doble función silenciosamente.
