# Prueba de Desempeño

Aplicación SPA para la gestión de reservas internas con autenticación basada en roles y backend simulado.

## Descripción

Esta aplicación permite administrar reservas desde una única interfaz:
- Login de usuario con sesión persistente en `localStorage`
- Roles diferenciados: `admin` y `user`
- Crear y eliminar reservas
- Ver todas las reservas para admin o solo las propias para usuarios
- Backend simulado con `json-server`

## Tecnologías

- `Vite` para bundling y servidor de desarrollo
- `Tailwind CSS` para estilos
- JavaScript moderno con módulos ES
- `json-server` para backend RESTful simulado
- `concurrently` para ejecutar frontend y backend en paralelo

## Instalación

Clona el repositorio e instala dependencias:

```bash
npm install
```

## Ejecución

Inicia el servidor de desarrollo y el backend simulado:

```bash
npm run dev
```

Abre el navegador en:

```text
http://localhost:5173
```

## Credenciales de prueba

- Administrador
  - email: `admin@test.com`
  - password: `A123456`

- Usuarios
  - email: `user@test.com`
  - password: `cA123456`

    - email: `user2@test.com`
    - password: `cA123456`

## Funcionalidades

- Autenticación de usuario con validación en `json-server`
- Roles y permisos:
  - `admin`: puede ver todas las reservas y eliminarlas
  - `user`: puede ver y crear sus reservas propias
- El botón `Eliminar` aparece solo para el admin o el dueño de la reserva
- Las reservas se cargan dinámicamente desde el backend simulado

## Estructura del proyecto

```text
P-Desempeno-JS/
├── db.json
├── index.html
├── package.json
├── README.md
├── src
│   ├── api
│   │   └── http.js
│   ├── components
│   │   ├── ReservationCard.js
│   │   └── Sidebar.js
│   ├── controllers
│   │   ├── home.controller.js
│   │   └── login.controller.js
│   ├── main.js
│   ├── router
│   │   └── router.js
│   ├── services
│   │   └── reservation.service.js
│   ├── style.css
│   ├── utils.js
│   └── views
│       ├── homeView.js
│       ├── loginView.js
│       ├── notFound.js
│       └── reservasView.js
└── vite.config.js
```

## Backend simulado

El backend se ejecuta en `http://localhost:3001` y usa `db.json` como fuente de datos.
Contiene usuarios y reservas que se consultan desde `src/api/http.js`.

## Notas adicionales

- El login persiste en `localStorage` para mantener sesión entre recargas.
- Si cambias `db.json`, reinicia `json-server` para aplicar los cambios.
- El código está dividido en módulos claros para facilitar mantenimiento.