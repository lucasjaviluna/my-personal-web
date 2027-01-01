# Lucas Luna — sitio personal

Base del sitio personal y blog de Lucas Luna, construido con Astro, TypeScript, React y Tailwind CSS. El sitio se genera de forma estática y contiene una portada en español e inglés.

## Requisitos

- Node.js 22.12 o superior
- npm

## Desarrollo

```bash
npm install
npm run dev
```

Abrí la dirección local indicada por Astro. `npm run check` verifica los tipos y `npm run build` verifica y genera el sitio en `dist/`. Con `npm run preview` podés revisar la versión compilada.

## Estructura

- `src/pages/`: rutas del sitio. La portada en español vive en `/` y la inglesa en `/en/`.
- `src/i18n/ui.ts`: textos y tipos para ambos idiomas. Al agregar una clave, mantené ambas traducciones.
- `src/data/projects.ts`: proyectos, enlaces y contenido en ambos idiomas.
- `src/data/experience.ts`: trayectoria y formación para la línea de tiempo, en ambos idiomas.
- `src/layouts/`: estructura común y metadatos.
- `src/components/`: portada y componentes compartidos; React está disponible para interacciones.
- `src/styles/`: estilos globales y variables de los temas. Tailwind CSS está integrado mediante su plugin de Vite; usá sus clases utilitarias en los componentes y las variables de tema para los colores compartidos.

## Navegación y apariencia

La cabecera (`src/components/Header.astro`) permanece visible al desplazarse e indica la sección activa. En pantallas de hasta 760 px, el menú lateral se cierra al elegir un enlace, tocar fuera del panel, usar el botón de cierre o pulsar Escape.

El sitio usa el tema oscuro por defecto y recuerda la elección del usuario cuando el navegador permite el almacenamiento local. El selector ES/EN lleva a la página equivalente. En los artículos solo aparece si la traducción está publicada.

Los títulos y enlaces de las tarjetas llevan al detalle del proyecto o la publicación. Al desplazarse por el detalle aparece el botón «Volver arriba». Tanto el desplazamiento como el menú lateral respetan la preferencia de movimiento reducido del sistema.

## Vista previa al compartir

Para que las redes sociales encuentren la imagen y la URL canónica, configurá `SITE_URL` con el origen público definitivo durante la compilación, por ejemplo `SITE_URL=https://ejemplo.com npm run build`. El valor debe incluir protocolo y dominio, sin ruta. La imagen general es `public/images/social-default.png` (1200 × 630). Sin `SITE_URL`, el sitio conserva título y descripción sociales, pero no genera URL canónica ni etiquetas de imagen absoluta.

Opcionalmente cada artículo puede definir `socialImage: "/images/mi-imagen.png"` y `socialImageAlt: "Descripción de la imagen"` en el encabezado Markdown. Guardá la imagen en `public/images/`, usá PNG, JPEG o WebP y verificá que sea accesible públicamente. Si no se especifica, se usa la imagen general. Cada plataforma decide cómo mostrar la vista previa y puede mantener una copia en caché.

## Indexación y publicación

Al compilar con `SITE_URL`, Astro genera `sitemap-index.xml`, los archivos de sitemap y un `robots.txt` que apunta al índice. Se incluyen las páginas generadas; los artículos en borrador no generan rutas. Las páginas con traducción publicada incluyen enlaces `hreflang` a ambas versiones. Sin `SITE_URL`, se genera un `robots.txt` sin referencia a sitemap y se omiten los enlaces absolutos; no se inventa ningún dominio.

Antes de publicar, configurá `SITE_URL` con la dirección definitiva en el proveedor de alojamiento y ejecutá una compilación. Después de compilar, `npm run test:seo` verifica los archivos generados; usá la misma variable `SITE_URL` tanto para compilar como para ejecutar esa verificación. Una vez desplegado el sitio, comprobá que el sitemap, `robots.txt` y las vistas previas para compartir sean accesibles en esa dirección. La visualización final de las tarjetas depende de cada plataforma.

## Próximos pasos

- Revisar y actualizar la trayectoria y la formación cuando sea necesario.
- Revisar y preparar nuevas publicaciones alineadas con LinkedIn.
- Definir dominio y alojamiento; configurar `SITE_URL` y verificar sitemap, URL canónicas y vistas previas cuando se conozca la dirección definitiva.
- Revisar textos, diseño y enlaces de proyectos con Lucas.

## Publicar artículos

Los artículos viven en `src/content/posts/es/` y `src/content/posts/en/`. Los ejemplos incluidos son borradores y no se publican. Para crear una publicación:

1. Creá un archivo `.md` en la carpeta del idioma, por ejemplo `es/mi-articulo.md`. Su ruta será `/blog/mi-articulo/` (en inglés: `/en/blog/mi-articulo/`).
2. Completá el encabezado y el contenido en Markdown. La fecha debe estar entre comillas y tener formato `AAAA-MM-DD`.

```markdown
---
title: "Título del artículo"
description: "Descripción breve para el listado y buscadores."
date: "2026-12-30"
tags: [frontend, aprendizaje]
draft: true
---

## Primera sección

Contenido del artículo.
```

3. Cambiá `draft` a `false` cuando esté listo y ejecutá `npm run build` para verificarlo. Los borradores no generan páginas ni aparecen en listados.
4. Para vincular una traducción, creá un archivo con la misma ruta y nombre en la carpeta del otro idioma. El selector de idioma aparece en un artículo solo cuando ambas versiones están publicadas. Cada idioma puede publicarse por separado.

Los artículos se ordenan por fecha descendente. Después de integrar los cambios al repositorio, es necesario volver a generar y desplegar el sitio para publicarlos. No hay publicación automática según la fecha.

## Actualizar proyectos

Los proyectos se definen en `src/data/projects.ts`. Cada entrada tiene un `slug` único, nombre, repositorio, tecnologías y textos para español e inglés. El mismo contenido alimenta las tarjetas de la portada y las páginas de detalle. Para agregar uno, incorporá una entrada con ambas traducciones y ejecutá `npm run build`; Astro generará sus rutas en `/proyectos/` y `/en/projects/`. Revisá las descripciones y enlaces cuando evolucione cada repositorio.
