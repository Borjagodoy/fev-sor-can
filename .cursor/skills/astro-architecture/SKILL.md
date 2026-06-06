---
name: astro-architecture
description: Convenciones estrictas para la creación de páginas y componentes en proyectos Astro en Fever.
---
<astro-architecture>
    <rules>
        ALWAYS use Tailwind CSS utility classes for styling.
        ALWAYS create a clean, reusable layout inside `src/layouts/Layout.astro`.
        ALWAYS use the native `<Image />` component from `astro:assets` for performance.
        NEVER hardcode asset paths inline outside the `src/assets/images/` directory.
        ALWAYS ensure the layout is fully responsive (mobile-first approach).
    </rules>

    <examples>
        Import correcto de imágenes:
```astro
        ---
        import { Image } from 'astro:assets';
        import backgroundImage from '../assets/images/candlelight-bg.jpg';
        ---
        <div style={`background-image: url(${backgroundImage.src})`}>...</div>
        ```
</examples>

<checklist>
- [ ] ¿La página usa el Layout común?
- [ ] ¿Todas las imágenes pasan por `astro:assets`?
- [ ] ¿El fondo y el QR están bien tipados e importados?
</checklist>
</astro-architecture>