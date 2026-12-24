# Roadmap de Desarrollo — bookGrid

Seguimiento de progreso por fases para la construcción de **bookGrid** (`client/` + `server/`).

---

## Fase 0 — Estructura Inicial (Completada)

- [x] Definir estructura de monorepo (`client/` y `server/`).
- [x] Inicializar `client/` con React 19, Vite 8, Oxlint y Tailwind CSS v4.
- [x] Inicializar `server/` con Node.js (ES Modules), Express 5, Mongoose, `bcrypt`, `jsonwebtoken`, `cors` y `dotenv`.
- [x] Configurar `.gitignore`, `.env.example` y endpoint base `GET /api/health`.

---

## Fase 1 — Base de Datos y Modelos (`server/`) (Completada)

- [x] Alinear variables `MONGODB_URI` y `CLIENT_URL` en `server/.env` y `server/.env.example`.
- [x] Levantar instancia local de MongoDB (`mongodb://127.0.0.1:27017/bookGrid`).
- [x] Crear módulo de conexión `server/src/config/db.js` e integrarlo en `server/src/server.js`.
- [x] Crear modelo `server/src/models/Admin.js` (`username`, `passwordHash`).
- [x] Crear modelo `server/src/models/Settings.js` (días laborales, horarios, anticipo, términos legales, `isConfigured`).
- [x] Crear modelo `server/src/models/Appointment.js` (datos del cliente, fecha, bloque horario con índice único compuesto, aceptación legal, anticipo, estado).
- [x] Crear inicialización automática (seed) de administrador único y documento base de `Settings`.

---

## Fase 2 — API de Administrador (`server/`)

- [ ] Crear middleware de autenticación JWT (`server/src/middlewares/authAdmin.js`).
- [ ] Implementar `POST /api/admin/login` con verificación `bcrypt` y emisión de JWT.
- [ ] Implementar `GET /api/admin/settings` y `PUT /api/admin/settings` (actualiza horarios, anticipo, términos y marca `isConfigured`).
- [ ] Implementar `GET /api/admin/appointments` para listar citas registradas.
- [ ] Probar flujo completo de endpoints privados con `curl`.

---

## Fase 3 — API Pública y Reglas de Negocio (`server/`)

- [ ] Crear middleware/validación de servicio configurado (`isConfigured === true`; de lo contrario responder *"El servicio no está disponible en este momento"*).
- [ ] Implementar servicio de cálculo de bloques horarios (`server/src/services/availabilityService.js`).
- [ ] Implementar `GET /api/public/config`.
- [ ] Implementar `GET /api/public/availability?date=YYYY-MM-DD` (estados: disponible/azul, ocupado/verde, no disponible/rojo).
- [ ] Implementar `POST /api/public/appointments` validando servicio configurado, `fecha > hoy`, horario laboral, prevención de empalmes y aceptación legal obligatoria.
- [ ] Probar casos límite (mismo día, horario duplicado, servicio sin configurar, términos no aceptados).

---

## Fase 4 — Interfaz Web en React + Tailwind (`client/`)

- [ ] Configurar `react-router-dom` con rutas `/` (pública) y `/admin` (privada).
- [ ] Crear cliente HTTP en `client/src/services/api.js` conectado a `VITE_API_URL`.
- [ ] Construir vista pública de reservas:
  - [ ] Pantalla de aviso cuando el servicio no está disponible.
  - [ ] Selector de fecha (`fecha > hoy`) y cuadrícula visual de horarios (azul, verde, rojo).
  - [ ] Formulario de reserva con visualización de anticipo, lectura de términos y casilla obligatoria de aceptación.
- [ ] Construir panel administrador:
  - [ ] Pantalla de login y manejo de sesión JWT.
  - [ ] Formulario de días y horarios laborales, anticipo y editor de términos legales.
  - [ ] Tabla/vista de citas registradas.

---

## Fase 5 — Documentación, Pruebas Finales y Despliegue

- [ ] Actualizar `README.md` reflejando `client/` y `server/`.
- [ ] Verificar build de producción (`npm run build` en `client/`) y lint (`npm run lint`).
- [ ] Probar flujo completo end-to-end (configurar como admin -> agendar como cliente -> verificar bloqueo de horario).
- [ ] Preparar variables de entorno para MongoDB Atlas y despliegue en Render (Web Service + Static Site).
