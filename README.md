# Benjamin Polzoni — Portfolio & SoftZoni

Portfolio profesional multipágina, bilingüe (**ES / EN**) y con modo **Dark / Light**, presentando el perfil de **Benjamin Polzoni** (Backend Developer Java / Spring Boot · Full Stack con Angular) y su marca **SoftZoni (La Pelu!)**.

## Stack técnico

- **Angular 20** (`provideZonelessChangeDetection()`, standalone components, Signals, `@defer`, `@if`/`@for`, View Transitions)
- **Tailwind CSS v4** (`@tailwindcss/postcss`)
- **GSAP + ScrollTrigger**
- **Lenis** smooth scroll (desactivado automáticamente con `prefers-reduced-motion: reduce`)
- **Lucide Angular**

## Desarrollo local

```bash
npm install
npm start
```

Abrir `http://localhost:4200`.

## Build de producción

```bash
npm run build
```

Los artefactos compilados quedan en `dist/benjamin-portfolio/browser`.

## Deploy en Vercel

El proyecto incluye `vercel.json` configurado con:
- Rewrite SPA hacia `/index.html` para rutas Angular (`/proyectos`, `/proyectos/:slug`, `/softzoni`, `/sobre-mi`).
- Headers `Cache-Control: public, max-age=31536000, immutable` para `/assets/(.*)`.

En Vercel:
- **Framework Preset:** Angular
- **Build Command:** `npm run build`
- **Output Directory:** `dist/benjamin-portfolio/browser`
