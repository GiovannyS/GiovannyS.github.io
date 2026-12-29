# Giovanny Salotto — Portafolio (`giovannys.github.io`)

Sitio web informativo y portafolio profesional bilingüe (ES / EN) construido con **Vite + React + TypeScript + Tailwind CSS**, listo para desplegarse gratis en **GitHub Pages** (`https://giovannys.github.io`).

## Cómo personalizar tus datos

1. **Textos, proyectos, enlaces y experiencia**: edita [`src/data/portfolio.ts`](src/data/portfolio.ts).
2. **CV en PDF**: coloca tu archivo PDF en `public/CV-Giovanny-Salotto.pdf` (o actualiza `cvUrl` en `src/data/portfolio.ts`).
3. **Formulario de contacto (Web3Forms gratuito)**:
   - Ve a https://web3forms.com, ingresa tu correo y obtén tu Access Key gratuita.
   - Pégala en `contact.web3formsAccessKey` dentro de `src/data/portfolio.ts`.
   - Mientras no la configures, el formulario usa automáticamente un respaldo limpio por `mailto:`.

## Desarrollo local

```bash
npm install
npm run dev
```

## Publicación en GitHub Pages (`giovannys.github.io`)

1. Crea el repositorio público **`GiovannyS.github.io`** en tu cuenta de GitHub (`GiovannyS`).
2. Sube este código a la rama `main`.
3. En GitHub, ve a **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**.
4. Cada `push` a `main` publicará automáticamente tu sitio en `https://giovannys.github.io`.
