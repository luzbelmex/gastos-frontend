# gastos-frontend

Frontend inicial para una plataforma personal de control de gastos mensuales. El proyecto está montado con **React + TypeScript + Vite** e incluye **React Router**, **React Bootstrap**, **Tailwind CSS**, **Font Awesome** y una instancia base de **Axios** preparada con variables de entorno.

## Requisitos

- Node.js 26.x (la versión verificada está en `.nvmrc`)
- npm incluido con Node.js

## Instalación

```bash
nvm install
nvm use
npm ci
```

## Variables de entorno

Copia el archivo de ejemplo y ajusta la URL de tu API:

```bash
cp .env.example .env
```

Variable disponible:

- `VITE_API_BASE_URL`: URL base del backend/API (ejemplo: `http://localhost:3000/api`).

## Scripts disponibles

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run format
npm run format:check
```

### Descripción rápida

- `npm run dev`: inicia el servidor de desarrollo.
- `npm run build`: compila TypeScript y genera el build de producción.
- `npm run preview`: sirve localmente el build generado.
- `npm run lint`: ejecuta validaciones básicas con `oxlint`.
- `npm run format`: aplica Prettier al proyecto.
- `npm run format:check`: valida que el formato cumpla con Prettier.

## Estructura principal

```text
src/
├── api/
│   └── http.ts
├── components/
│   └── MainNavigation.tsx
├── pages/
│   ├── DashboardPage.tsx
│   └── LoginPage.tsx
├── App.tsx
├── index.css
├── main.tsx
└── vite-env.d.ts
```

## Funcionalidad inicial incluida

- Dashboard principal responsive con enfoque visual para la plataforma de gastos.
- Página de login de presentación, sin autenticación real todavía.
- Navegación entre dashboard y login con React Router.
- React Bootstrap para layout/componentes y Tailwind CSS para utilidades visuales.
- Axios centralizado en `src/api/http.ts`, usando `VITE_API_BASE_URL`.

## Desarrollo

```bash
npm run dev
```

La aplicación quedará disponible en la URL que Vite muestre en consola (por defecto `http://localhost:5173`).

## Build y preview

```bash
npm run build
npm run preview
```

## Notas

- Los archivos `.env` y variantes locales se ignoran en Git; el único archivo de referencia versionado es `.env.example`.
- Esta base deja el frontend listo para crecer con autenticación, consumo real de endpoints y módulos de gastos.
