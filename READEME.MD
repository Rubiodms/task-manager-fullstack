# 📋 Task Manager - Proyecto Integrador 4

## 🌟 Descripción del proyecto

Task Manager es una aplicación web SPA desarrollada como parte del Proyecto Integrador 4.

La aplicación permite que usuarios autenticados gestionen sus tareas de manera segura y persistente mediante Firebase Authentication y Cloud Firestore.

Cada usuario puede:

- Registrarse.
- Iniciar sesión.
- Mantener su sesión activa.
- Crear tareas.
- Consultar sus tareas.
- Marcar tareas como completadas.
- Eliminar tareas.
- Recibir un resumen de sus tareas por correo electrónico.

La aplicación fue desarrollada siguiendo una arquitectura por capas, utilizando TypeScript, Firebase, AWS SES y Vercel.

---

# 🎯 Objetivos cumplidos

### Autenticación

- Registro con email y contraseña.
- Inicio de sesión.
- Cierre de sesión.
- Persistencia de sesión.
- Protección de rutas privadas.
- Manejo de errores de autenticación.

### Gestión de tareas

- Crear tareas.
- Listar tareas.
- Eliminar tareas.
- Marcar tareas como completadas.
- Persistencia en Firestore.
- Filtrado de tareas por usuario.

### Persistencia y sincronización

- Datos almacenados en Cloud Firestore.
- Actualización automática mediante onSnapshot.
- Estados de carga.
- Manejo de errores.

### Email

- Envío de resumen de tareas mediante AWS SES.
- Implementación mediante Vercel Functions.
- Credenciales protegidas fuera del frontend.

### Testing

- Tests unitarios.
- Tests de componentes.
- Uso de Vitest y React Testing Library.

### Deploy

- Aplicación desplegada en Vercel.
- Variables de entorno configuradas correctamente.

---

# 🏗️ Decisiones arquitectónicas

Para mantener una separación clara de responsabilidades se utilizó una arquitectura por capas.

```text
src/
│
├── components/
│   ├── TaskForm.tsx
│   ├── TaskItem.tsx
│   └── TaskList.tsx
│
├── features/
│   └── auth/
│       └── AuthContext.tsx
│
├── hooks/
│   ├── useAuth.ts
│   ├── useTasks.ts
│   └── useEmail.ts
│
├── pages/
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   └── TasksPage.tsx
│
├── routes/
│   ├── AppRoutes.tsx
│   └── ProtectedRoute.tsx
│
├── services/
│   └── firebaseConfig.ts
│
├── tests/
│   ├── TaskForm.test.tsx
│   └── TaskList.test.tsx
│
└── types/
    └── task.types.ts
```

### Justificación

- Components: componentes visuales reutilizables.
- Pages: vistas principales de la aplicación.
- Hooks: encapsulan lógica reutilizable.
- Services: integración con servicios externos.
- Types: tipado centralizado.
- Routes: manejo de navegación y protección de rutas.
- Features: agrupación por dominio de negocio.

Esta estructura facilita el mantenimiento y escalabilidad del proyecto.

---

# 🔥 Tecnologías utilizadas

- React 18
- TypeScript
- Vite
- Firebase Authentication
- Cloud Firestore
- React Router DOM
- AWS SES
- Vercel Functions
- Vitest
- React Testing Library

---

# ⚙️ Instalación local

Clonar repositorio:

```bash
git clone https://github.com/Rubiodms/task-manager-fullstack.git
```

Ingresar al proyecto:

```bash
cd proyecto-integrador-tasks
```

Instalar dependencias:

```bash
npm install
```

Crear archivo `.env`

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
AWS_ACCESS_KEY_ID_CUSTOM=
AWS_SECRET_ACCESS_KEY_CUSTOM=
AWS_REGION_CUSTOM=
AWS_EMAIL_FROM=
```

Iniciar servidor:

```bash
npm run dev
```

---

# 🧪 Testing

Ejecutar pruebas:

```bash
npm test
```

Pruebas implementadas:

- TaskForm
- TaskList

Los tests validan:

- Renderizado.
- Interacción del usuario.
- Envío de formularios.
- Estados vacíos.
- Estados de carga.

---

# 🔐 Seguridad

Las credenciales sensibles no se encuentran hardcodeadas.

Medidas implementadas:

- Variables de entorno para Firebase.
- Variables de entorno para AWS.
- Archivo `.env` excluido mediante `.gitignore`.
- Reglas de Firestore por usuario autenticado.

---

# 📧 Flujo de envío de emails

1. El usuario inicia sesión.
2. Accede a sus tareas.
3. Presiona el botón "Enviar resumen por correo".
4. El frontend realiza una petición a una Vercel Function.
5. La función serverless utiliza AWS SES.
6. AWS SES envía el correo al usuario.
7. El usuario recibe un resumen actualizado de sus tareas.

De esta forma las credenciales de AWS nunca son expuestas en el navegador.

---

# 🤖 Uso de Inteligencia Artificial durante el desarrollo

Durante el desarrollo se utilizó ChatGPT como herramienta de apoyo técnico.

La IA fue utilizada como herramienta de apoyo y consulta, mientras que todas las decisiones finales de implementación fueron analizadas y adaptadas al contexto del proyecto.

Buenas prácticas aprendidas:

- Separación de responsabilidades.
- Uso consistente de TypeScript.
- Centralización de lógica mediante hooks.
- Protección de rutas privadas.
- Manejo seguro de credenciales.
- Desarrollo guiado por pruebas.

---

# 🌐 URL de producción

Agregar URL de Vercel:

```text
https://project-root-tasks-j90vcf5au-santiago-rubio-s-projects.vercel.app
```

---

# 📂 Repositorio

Agregar enlace del repositorio:

```text
https://github.com/Rubiodms/task-manager-fullstack
```

---

# 👨‍💻 Autor

Santiago Rubio

Proyecto Integrador 4
Desarrollo de Software Full Stack
