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

La ruta principal abre la vista administrativa. Para revisar la maqueta usa las rutas de cada perfil:

- [Doctor](http://localhost:3000/doctor)
- [Administración](http://localhost:3000/administracion)

Accede desde **Iniciar sesión** con el usuario del personal de PostgreSQL. En **Historia clínica** busca al paciente por DNI o número de HC, consulta sus atenciones y registra una nueva. El backend busca al paciente en PostgreSQL y guarda la atención en MongoDB. El frontend utiliza `CLINIMIND_BACKEND_URL` en tiempo de ejecución (por defecto `http://127.0.0.1:3001`). Para una prueba local, ingresa con una cuenta de personal habilitada para datos de prueba. Las demás pantallas de la maqueta usan datos ficticios.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Inter](https://rsms.me/inter/).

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

## Despliegue en Dokploy desde Git

Crea una **Application** y selecciona **Git** como proveedor. Usa la URL de
clonado HTTPS si el repositorio es público. Si es privado, configura una clave
SSH de despliegue en Dokploy y usa la URL SSH del repositorio. La rama elegida
debe estar publicada en Git y contener el `Dockerfile` y el `.dockerignore`.
[Guía del proveedor Git](https://docs.dokploy.com/docs/core/providers#git).

| Campo en Dokploy | Valor |
| --- | --- |
| Branch | `main` |
| Build Path | `/` |
| Build Type | `Dockerfile` |
| Dockerfile Path | `Dockerfile` |
| Docker Context Path | `.` |
| Docker Build Stage | Dejar vacío para usar la última etapa |
| Domains → Container Port | `3000` |
| Environment | `CLINIMIND_BACKEND_URL=http://<servicio-backend>:3001` |

Guarda la configuración y pulsa **Deploy**. En **Domains**, vincula el dominio
al puerto interno `3000`.

El navegador solo habla con este servicio: las rutas `/api/sesion`,
`/api/pacientes` y `/api/historias` son proxies del servidor Next.js, que reenvía
al backend usando `CLINIMIND_BACKEND_URL` (por defecto `http://127.0.0.1:3001`).
Por eso, en Dokploy, esa variable debe apuntar al **nombre del servicio del
backend** en la red interna, no a `localhost`. Es una variable de runtime: no
requiere reconstruir la imagen.

La sesión se guarda en una cookie `clinimind_sesion` (httpOnly), así que el
navegador nunca necesita la URL del backend ni `NEXT_PUBLIC_API_URL`.

El backend (`CliniMind-Backend`) se despliega como un servicio aparte en el puerto
`3001`. Los pasos completos están en
[`db/README.md`](https://github.com/Landon112007/CliniMind-Backend/blob/main/db/README.md)
y
[`docs/DESPLIEGUE_DOKPLOY.md`](https://github.com/Landon112007/CliniMind-Backend/blob/main/docs/DESPLIEGUE_DOKPLOY.md).

Puedes probar la misma imagen en local con Docker.

```sh
docker build -t clinimind-frontend .
docker run --rm -p 127.0.0.1:3000:3000 \
  -e CLINIMIND_BACKEND_URL=http://host.docker.internal:3001 clinimind-frontend
```

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
