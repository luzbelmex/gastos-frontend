# gastos-frontend

Cliente React + TypeScript + Vite. Copie `.env.example` a `.env`; defina `VITE_API_BASE_URL` (por defecto `http://localhost:3000/api`) y `VITE_API_KEY` para las rutas protegidas por API key.

Usa **Node.js 26.x** y el npm incluido con Node.js. Con `nvm`, instala y activa
la versión verificada de `.nvmrc`:

```bash
nvm install
nvm use
npm ci
npm run dev
```

Scripts: `dev`, `build`, `preview`, `lint`, `format`, `format:check`.

La sesión JWT se conserva en `localStorage`; Axios adjunta el bearer token y `x-api-key`. El dashboard y los meses son protegidos y se cargan desde la API. Cree períodos con **Agregar mes**, capture movimientos manualmente y agregue tantos pagos de nómina como reciba. Cada ciclo termina el día anterior a la siguiente nómina registrada o, si aún no existe, abarca 14 días desde el depósito. Puede cruzar de mes. **Por pagar** solo incluye pendientes; **Sobra** descuenta todos los gastos del ciclo. Los registros heredados de sueldo único siguen visibles como un pago derivado. Las URLs son `/mes/:year/:month` (por ejemplo `/mes/2025/junio`); las rutas mensuales heredadas redirigen.
