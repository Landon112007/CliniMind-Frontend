# CliniMind — Frontend

Aplicación web de gestión clínica construida con [Next.js](https://nextjs.org)
(App Router), React 19, TypeScript y Tailwind CSS 4.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Estructura del proyecto

```text
.
├── public/                 # Archivos estáticos públicos (imágenes, fuentes, íconos)
├── src/
│   ├── app/                # Sistema de enrutamiento basado en App Router
│   │   ├── favicon.ico
│   │   ├── layout.tsx      # Diseño raíz compartido de la aplicación
│   │   ├── page.tsx        # Página principal de la ruta (/)
│   │   ├── globals.css     # Estilos globales de CSS/Tailwind
│   │   └── (auth)/         # Grupos de rutas (no afectan la URL)
│   │       ├── login/
│   │       │   └── page.tsx
│   │       └── register/
│   │           └── page.tsx
│   ├── components/         # Componentes de UI reutilizables globalmente
│   │   ├── ui/             # Componentes base (botones, inputs, modales)
│   │   └── Navbar.tsx
│   ├── hooks/              # Custom Hooks de React
│   │   └── useWindowSize.ts
│   ├── lib/                # Utilidades, configuraciones o clientes externos
│   │   └── utils.ts
│   ├── services/           # Comunicación con APIs externas o lógica de negocio
│   │   └── api.ts
│   └── types/              # Definiciones de tipos de TypeScript
│       └── index.ts
├── .env.local              # Variables de entorno locales (privadas)
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

### Convenciones

- **Importaciones con alias**: `@/` apunta a `src/` (`@/components/Navbar`,
  `@/services/api`).
- **Server Components por defecto**: usa `"use client"` solo cuando necesites
  hooks, eventos o APIs del navegador.
- **Responsabilidades**: `services/` hace las peticiones (sin React),
  `hooks/` orquesta estado, `components/` presenta, y `lib/`/`types/` son
  utilidades y contratos compartidos.
- **Variables de entorno**: las públicas usan el prefijo `NEXT_PUBLIC_` y viven
  en `.env.local` (ignorado por Git).

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
