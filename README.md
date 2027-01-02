# gastos-frontend

Aplicación para registrar gastos, controlar qué pagos están pendientes y ver cuánto te queda de cada sueldo.

El código de este repositorio se distribuye bajo la [licencia MIT](LICENSE).

## Manual de usuario

### 1. Entra a tu cuenta

En **Inicia sesión**, escribe tu correo y contraseña y pulsa **Continuar**. Si aún no tienes cuenta, selecciona **¿No tienes cuenta? Regístrate**, escribe tu nombre, correo y una contraseña de al menos ocho caracteres, y pulsa **Registrarme**.

Desde la barra de navegación puedes volver al **Dashboard**, cambiar entre **Modo claro** y **Modo oscuro**, o pulsar **Salir** para cerrar sesión.

### 2. Crea y abre un mes

En el dashboard, pulsa **Agregar mes**, selecciona el año y el mes, y confirma con **Crear mes**. Pulsa su tarjeta en **Meses disponibles** para abrirlo. Cada tarjeta muestra cuántos movimientos tiene ese mes.

### 3. Registra y actualiza tus gastos

- **Agregar movimiento:** escribe el concepto, el importe y la fecha del gasto, y pulsa **Guardar movimiento**.
- **Editar un movimiento:** pulsa el icono de lápiz de su fila, modifica los datos y pulsa **Guardar cambios**. La vista vuelve a consultar el mes y ordena los movimientos del más antiguo al más reciente.
- **Marcar como pagado:** activa la casilla **Pagado** de la fila. Se guarda automáticamente y se conserva al recargar la página. Si la desmarcas, el gasto vuelve a contar como pendiente.

### 4. Registra tus sueldos y revisa cuánto te queda

Dentro del mes, pulsa **Agregar sueldo**, indica el importe y la fecha del depósito, y pulsa **Guardar pago**. Puedes registrar varios sueldos en un mismo mes y editar cada uno con el icono de lápiz de su tarjeta.

Cada tarjeta de **Pagos de nómina** muestra la fecha de depósito y el período que cubre. El ciclo comienza ese día y termina el día anterior a la siguiente nómina registrada. Si aún no has registrado la siguiente, se estima un ciclo de 14 días desde el depósito. Puede incluir gastos del mes siguiente: lo que importa es la fecha del movimiento.

| Indicador                | Qué significa                                                           |
| ------------------------ | ----------------------------------------------------------------------- |
| **Salario**              | El importe del sueldo que registraste.                                  |
| **Total de movimientos** | La suma de todos los gastos del ciclo, pagados y pendientes.            |
| **Por pagar**            | La suma de los gastos del ciclo que aún no están marcados como pagados. |
| **Sobra**                | El sueldo menos todos los gastos del ciclo, estén pagados o no.         |

Por ejemplo: si recibes $5,000 y tienes un gasto pagado de $300 y otro pendiente de $700, **Total de movimientos** muestra $1,000, **Por pagar** muestra $700 y **Sobra** muestra $4,000. Al liquidar el segundo gasto, **Por pagar** baja a $0; el total y el sobrante no cambian.

### 5. Lleva un registro de tus compromisos y tarjetas

Desde el dashboard puedes abrir **Ver pagos mensuales**, **Ver pagos anuales** o **Ver control de tarjetas**. En cada vista, pulsa el botón **Agregar** correspondiente, escribe el concepto o nombre y, si quieres, añade importe, fecha y notas. Pulsa **Guardar** para añadirlo a la lista. Estos registros son de planeación: para que un gasto entre en un ciclo de nómina, regístralo como movimiento en una vista mensual.

Cuando una operación muestra una alerta flotante, puedes cerrarla manualmente o esperar a que desaparezca después de cinco segundos.

## Instalación y desarrollo

Cliente React + TypeScript + Vite. Copia `.env.example` a `.env`; define `VITE_API_BASE_URL` (por defecto `http://localhost:3000/api`) y `VITE_API_KEY` para las rutas protegidas por API key. El backend debe estar en ejecución.

Usa **Node.js 26.x** y el npm incluido con Node.js. Con `nvm`, instala y activa
la versión verificada de `.nvmrc`:

```bash
nvm install
nvm use
npm ci
npm run dev
```

Scripts: `dev`, `build`, `preview`, `lint`, `format`, `format:check`.

La sesión JWT se conserva en `localStorage`; Axios adjunta el bearer token y `x-api-key`. Las vistas de la cuenta están protegidas y se cargan desde la API. Las URLs mensuales usan `/mes/:year/:month` (por ejemplo `/mes/2025/junio`); las rutas anteriores redirigen y los registros heredados de sueldo único siguen disponibles.
