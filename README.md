# <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" width="32" height="32" valign="middle" /> bookGrid — Sistema de Gestión de Citas (Open-Source)

![Estado](https://img.shields.io/badge/estado-en%20desarrollo-blue)
![Licencia](https://img.shields.io/badge/licencia-MIT-green)
![Colaboración](https://img.shields.io/badge/desarrollo-Humano%20%2B%20Agentes%20de%20IA-purple)
![Stack](https://img.shields.io/badge/stack-React%20%7C%20MongoDB%20%7C%20Render-informational)

> [!NOTE]
> **Desarrollo colaborativo con Agentes de IA:** Este repositorio ha sido diseñado y construido en conjunto con **agentes de inteligencia artificial**, bajo la dirección, criterios de arquitectura y supervisión de **[Jonathan Medina](https://jonathanmedina.me/)**.

Aplicación web **open-source** para la gestión y reserva de citas en línea, diseñada como una **versión demo escalable** con arquitectura modular y desacoplada. Su objetivo es ofrecer una base limpia, profesional y lista para que cualquier persona técnica pueda clonar, adaptar a su negocio y extender sin fricción.

---

## Tabla de Contenidos

- [Propósito y Enfoque](#propósito-y-enfoque)
- [Stack Tecnológico](#stack-tecnológico)
- [Perfiles y Reglas de Negocio](#perfiles-y-reglas-de-negocio)
  - [Perfil Público (Cliente)](#a-perfil-público-acceso-libre---cliente)
  - [Perfil Administrador (Privado)](#b-perfil-administrador-acceso-privado)
- [Arquitectura del Repositorio](#arquitectura-del-repositorio)
- [Modelos de Base de Datos (MongoDB / Mongoose)](#modelos-de-base-de-datos-mongodb--mongoose)
- [Contrato de API REST](#contrato-de-api-rest)
- [Instalación y Configuración Local](#instalación-y-configuración-local)
- [Despliegue en Render](#despliegue-en-render)
- [Créditos, Atribución y Colaboración con IA](#créditos-atribución-y-colaboración-con-ia)
- [Licencia](#licencia)

---

## <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/chrome/chrome-original.svg" width="22" height="22" valign="middle" /> Propósito y Enfoque

Aunque el proyecto está orientado inicialmente a desplegarse como una **demo funcional**, está estructurado como un monorepo limpio, modular y desacoplado que separa claramente la interfaz de usuario, la lógica de negocio y la capa de persistencia. Esto facilita hacer *fork*, personalizar reglas de negocio, integrar pasarelas de pago reales o escalar a múltiples sucursales y proveedores.

---

## <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/vscode/vscode-original.svg" width="22" height="22" valign="middle" /> Stack Tecnológico

| Capa | Tecnología | Descripción |
| :--- | :--- | :--- |
| **Frontend** | React + JavaScript (Vite) + Tailwind CSS | Interfaz minimalista, responsiva, moderna y enfocada en UX. |
| **Backend** | API REST (Node.js / Express) | Servicio desacoplado preparado para desplegarse en **Render**. |
| **Base de Datos** | MongoDB + Mongoose | Persistencia NoSQL con modelado de esquemas, validaciones e índices atómicos. |
| **Seguridad** | `bcrypt` + JWT | Contraseñas hasheadas y protección de endpoints administrativos mediante tokens. |
| **Despliegue** | Render + MongoDB Atlas | Despliegue sencillo de servicio web (API) y sitio estático (Frontend). |

---

## <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" width="22" height="22" valign="middle" /> Perfiles y Reglas de Negocio

### A. Perfil Público (Acceso Libre - Cliente)

1. **Validación de disponibilidad del servicio:**
   Al cargar la aplicación o intentar consultar/agendar, el sistema verifica en MongoDB si el administrador ya configuró los días y horarios laborales (`isConfigured`). Si aún **no** están configurados, el backend rechaza cualquier petición y la interfaz muestra claramente el mensaje:
   > *"El servicio no está disponible en este momento"*

2. **Consulta de fecha y hora:**
   Selector interactivo de fecha acompañado de una cuadrícula visual de bloques horarios.

3. **Regla de anticipación (No mismo día):**
   No se permite agendar citas para el día en curso; únicamente están habilitadas las reservas a partir del día siguiente (`fecha > hoy`).

4. **Prevención de empalmes:**
   Las citas no pueden contradecirse ni duplicarse en un mismo horario. La regla se garantiza en dos capas:
   - **Frontend (UX):** Bloqueo visual e interactivo de horarios ya ocupados o no laborables.
   - **Backend (Integridad):** Validación estricta y protección contra condiciones de carrera mediante índice único compuesto o validación atómica en MongoDB.

5. **Calendario interno visual (Cuadrícula de bloques):**
   Cada hora se representa como un recuadro gráfico con codificación de color semántica:

   | Color | Estado | Significado |
   | :--- | :--- | :--- |
   | ![Azul](https://img.shields.io/badge/-Azul-2563EB?style=flat-square) | Disponible | Horario libre y habilitado para reservar. |
   | ![Verde](https://img.shields.io/badge/-Verde-16A34A?style=flat-square) | Ocupado | Horario ya agendado por otro usuario. |
   | ![Rojo](https://img.shields.io/badge/-Rojo-DC2626?style=flat-square) | No disponible | Fuera de horario laboral o día no laborable. |

6. **Confirmación legal y anticipo:**
   Antes de confirmar y enviar la cita, el cliente debe visualizar el monto/porcentaje de anticipo requerido, leer los términos, condiciones y avisos legales vigentes configurados por el administrador, y marcar obligatoriamente una casilla de aceptación explícita.

---

### B. Perfil Administrador (Acceso Privado)

1. **Autenticación segura:**
   Inicio de sesión mediante **usuario único y contraseña** (almacenada con hash seguro usando `bcrypt` y sesión protegida con JWT).

2. **Gestión de días y horarios laborales:**
   Panel de control para activar o desactivar días de la semana y definir los bloques de hora de inicio y fin de atención. Todo cambio se refleja de inmediato en la vista pública.

3. **Configuración de anticipo:**
   Campo editable para definir el monto o porcentaje de anticipo que se muestra al cliente antes de finalizar su reserva.

4. **Gestión legal:**
   Editor para redactar y actualizar los términos y condiciones, políticas de cancelación y avisos legales que el cliente debe aceptar de forma obligatoria.

5. **Visualización de citas:**
   Vista administrativa clara para consultar las citas registradas, sus datos de contacto, horario reservado y estado.

---

## <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg" width="22" height="22" valign="middle" /> Arquitectura del Repositorio

El proyecto sigue una estructura de monorepo con separación clara entre cliente y servidor:

```text
bookGrid/
├── backend/                     # API REST (desplegable como Web Service en Render)
│   ├── src/
│   │   ├── config/              # Conexión a MongoDB y configuración general
│   │   ├── controllers/         # Lógica de controladores (públicos y admin)
│   │   ├── middlewares/         # Autenticación JWT, validación de servicio y errores
│   │   ├── models/              # Esquemas de Mongoose (Settings, Appointment, Admin)
│   │   ├── routes/              # Definición de rutas REST
│   │   ├── services/            # Reglas de negocio (horarios, disponibilidad, validaciones)
│   │   └── app.js / server.js   # Punto de entrada del servidor
│   ├── .env.example             # Variables de entorno documentadas del backend
│   └── package.json
├── frontend/                    # SPA en React + Vite + Tailwind CSS (Static Site en Render)
│   ├── src/
│   │   ├── components/          # Cuadrícula horaria, formularios, modales legales, etc.
│   │   ├── pages/               # Vista pública de reservas y panel administrativo
│   │   ├── services/            # Cliente HTTP para consumo de la API REST
│   │   └── main.jsx / App.jsx
│   ├── .env.example             # Variables de entorno documentadas del frontend
│   └── package.json
├── LICENSE                      # Licencia MIT (Jonathan Medina, 2026)
└── README.md                    # Documentación principal del proyecto
```

---

## <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg" width="22" height="22" valign="middle" /> Modelos de Base de Datos (MongoDB / Mongoose)

1. **`Settings` / `Configuration`**
   - Días laborales habilitados por semana.
   - Rango de horarios de atención (hora de inicio y hora de fin / bloques horarios).
   - Monto o porcentaje de anticipo requerido.
   - Texto de términos, condiciones, políticas de cancelación y avisos legales.
   - Bandera booleana `isConfigured` para controlar la disponibilidad pública del servicio.

2. **`Appointment`**
   - Nombre y datos de contacto del cliente.
   - Fecha de la cita y bloque horario reservado (protegidos con índice único compuesto para impedir empalmes).
   - Aceptación de términos legales (`acceptedTerms`: booleano + `acceptedAt`: timestamp).
   - Monto/porcentaje de anticipo aplicable al momento de crear la reserva.
   - Estado de la cita y marcas de tiempo (`createdAt`, `updatedAt`).

3. **`Admin`**
   - Usuario único (`username`).
   - Contraseña hasheada con `bcrypt` (`passwordHash`).

---

## <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg" width="22" height="22" valign="middle" /> Contrato de API REST

### Endpoints Públicos

| Método | Ruta sugerida | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/public/config` | Obtiene estado del servicio (`isConfigured`), monto de anticipo y términos legales. Si no está configurado, informa indisponibilidad. |
| `GET` | `/api/public/availability?date=YYYY-MM-DD` | Devuelve la cuadrícula horaria del día solicitado indicando bloques disponibles (azul), ocupados (verde) y fuera de horario/día no laborable (rojo). |
| `POST` | `/api/public/appointments` | Registra una nueva cita validando que el servicio esté configurado, `fecha > hoy`, dentro de horario laboral, sin empalme y con términos aceptados. |

### Endpoints Privados (Requieren Autenticación JWT)

| Método | Ruta sugerida | Descripción |
| :--- | :--- | :--- |
| `POST` | `/api/admin/login` | Autentica al administrador único y devuelve un token JWT seguro. |
| `GET` | `/api/admin/settings` | Obtiene la configuración completa actual del sistema. |
| `PUT` | `/api/admin/settings` | Actualiza días/horarios laborales, monto de anticipo, texto legal y marca `isConfigured`. |
| `GET` | `/api/admin/appointments` | Lista las citas registradas y su estado para consulta administrativa. |

---

## <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/bash/bash-original.svg" width="22" height="22" valign="middle" /> Instalación y Configuración Local

### 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd bookGrid
```

### 2. Configurar variables de entorno

Copia los archivos `.env.example` en `/backend` y `/frontend` y ajusta tus valores:

**`/backend/.env`**
```env
PORT=4000
MONGODB_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/bookGrid
JWT_SECRET=tu_secreto_jwt_seguro
ADMIN_USERNAME=admin
ADMIN_PASSWORD=tu_contrasena_inicial_segura
CLIENT_URL=http://localhost:5173
```

**`/frontend/.env`**
```env
VITE_API_URL=http://localhost:4000/api
```

### 3. Instalar dependencias y ejecutar

```bash
# En una terminal: Backend
cd backend
npm install
npm run dev

# En otra terminal: Frontend
cd frontend
npm install
npm run dev
```

---

## Despliegue en Render

1. **Base de datos (MongoDB Atlas):**
   - Crea un clúster gratuito en MongoDB Atlas, habilita el acceso de red correspondiente y obtén tu cadena de conexión (`MONGODB_URI`).

2. **Backend (Render Web Service):**
   - Conecta este repositorio en Render y crea un **Web Service**.
   - Define el **Root Directory** como `backend`.
   - Configura el comando de build (`npm install`) y el comando de inicio (`npm start`).
   - Agrega las variables de entorno (`MONGODB_URI`, `JWT_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `CLIENT_URL`).

3. **Frontend (Render Static Site):**
   - Crea un **Static Site** apuntando al mismo repositorio con **Root Directory** en `frontend`.
   - Comando de build: `npm install && npm run build`.
   - Directorio de publicación: `dist`.
   - Configura `VITE_API_URL` apuntando a la URL pública de tu Web Service en Render.

---

## Créditos, Atribución y Colaboración con IA

- **Autoría y Dirección Arquitectónica:** Esta obra original, su concepto funcional y su arquitectura han sido creados por **[Jonathan Medina](https://jonathanmedina.me/)**.
- **Desarrollo en conjunto con Agentes de IA:** Este repositorio es el resultado de un flujo de trabajo colaborativo entre **[Jonathan Medina](https://jonathanmedina.me/)** y **agentes de inteligencia artificial**, combinando criterio de ingeniería humana con asistencia automatizada para documentación, diseño y desarrollo.
- **Uso Open-Source:** Cualquier usuario técnico es libre de copiar, adaptar, modificar y mejorar este repositorio bajo sus propios términos y necesidades, **siempre manteniendo la atribución correspondiente al autor original ([Jonathan Medina](https://jonathanmedina.me/))**.

---

## Licencia

Este proyecto se distribuye bajo la **Licencia MIT** a nombre de **[Jonathan Medina](https://jonathanmedina.me/) (2026)**.

Esto permite usar, copiar, modificar, fusionar, publicar, distribuir y escalar el repositorio libremente, siempre que se conserve el aviso de copyright y la atribución al autor original en todas las copias o partes sustanciales del software.
