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
- `src/layouts/`: estructura común y metadatos.
- `src/components/`: portada y componentes compartidos; React está disponible para interacciones.
- `src/styles/`: estilos globales y variables de los temas. Tailwind CSS está integrado mediante su plugin de Vite; usá sus clases utilitarias en los componentes y las variables de tema para los colores compartidos.

El selector de tema guarda la preferencia en el navegador cuando el almacenamiento está disponible; inicialmente utiliza la preferencia del sistema. Los enlaces entre idiomas llevan a la portada equivalente. Antes de agregar páginas, extender el selector para preservar la ruta correspondiente.

## Próximos pasos

- Completar la experiencia, formación y línea de tiempo cuando esté disponible el CV.
- Definir el contenido inicial y agregar artículos en Markdown con sus traducciones.
- Definir dominio y alojamiento; configurar URL canónicas, sitemap y datos de difusión cuando se conozca la dirección definitiva.
- Revisar textos, diseño y enlaces de proyectos con Lucas.
