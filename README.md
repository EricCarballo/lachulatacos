# La Chula Tacos — Landing

Sitio estático para **La Chula Tacos** (street-gourmet en Navojoa, Sonora). Incluye home, menú completo, nosotros y galería con lightbox.

> Parte del monorepo `landing-lachulatacos`. Agentes y skills viven en la raíz del repo; este directorio es la app Astro desplegable.

**Stack:** [Astro 5](https://astro.build) · [Tailwind CSS v4](https://tailwindcss.com) · [React 19](https://react.dev) (isla de testimonios)

**URL de producción configurada:** `https://lachulatacosmx.netlify.app/` (`astro.config.mjs`)

## Requisitos

- Node.js **≥ 20**

## Comandos

| Comando | Acción |
| :--- | :--- |
| `npm install` | Instala dependencias |
| `npm run dev` | Servidor de desarrollo en `http://localhost:4321` |
| `npm run build` | Genera el sitio en `./dist/` |
| `npm run preview` | Sirve `./dist/` localmente (post-build) |
| `npm run check` | Diagnósticos TypeScript + Astro (`astro check`) |

Antes de desplegar:

```sh
npm run check && npm run build
```

## Rutas

| Ruta | Archivo | Contenido |
| :--- | :--- | :--- |
| `/` | `src/pages/index.astro` | Hero, menú destacado, experiencia, testimonios, ubicación |
| `/menu` | `src/pages/menu.astro` | Menú completo con pestañas |
| `/nosotros` | `src/pages/nosotros.astro` | Historia, pilares, cita |
| `/galeria` | `src/pages/galeria.astro` | Grid con filtros y lightbox |

## Estructura del proyecto

```text
public/imgs/          # Imágenes estáticas (URLs: /imgs/...)
src/
  data/site.ts        # Textos, menú, galería, navegación, CTAs
  layouts/Layout.astro
  pages/              # Una página por ruta
  components/         # UI Astro + Testimonials.jsx (client:visible)
  scripts/            # navbar-menu, gallery, menu-tabs (TypeScript)
  styles/global.css   # Tailwind v4 + tokens de marca
```

## Editar contenido

La mayor parte del copy y datos viven en **`src/data/site.ts`**:

- `site` — nombre, WhatsApp, horarios, redes
- `navLinks` — enlaces del navbar
- `menuItems` / `fullMenu` — platos y precios
- `aboutPage` — página Nosotros
- `galleryPage` — imágenes y categorías de la galería

Imágenes nuevas: colócalas en `public/imgs/` y referencia con `/imgs/nombre.jpg` (sin prefijo `public/`).

## Despliegue

El build es **estático**. Configura el host con **base directory** `lachulatacos` (monorepo):

- **Base directory:** `lachulatacos`
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node:** 20 o superior

Ejemplo local con Vercel CLI:

```sh
cd lachulatacos
npm run build
npx vercel --prod
```

## IDE

Desde la raíz del repo, `.vscode/settings.json` apunta Tailwind a `lachulatacos/src/styles/global.css`. Si abres solo la carpeta `lachulatacos/` como workspace, usa la config local en `lachulatacos/.vscode/`.
# lachulatacos
