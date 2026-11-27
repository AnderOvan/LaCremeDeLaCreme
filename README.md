# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

```markdown
# 🔥 Vulkania Gas — Plataforma Full Stack (React + Spring Boot)

Aplicación web SPA para la distribución y venta de cilindros de gas licuado, integrada con una API RESTful segura mediante **Spring Boot**, **Spring Security (JWT)** y base de datos **MySQL**.

---

## 📁 Estructura del Proyecto

```text
├── backend/          # API REST en Java / Spring Boot (Puerto 8080)
├── public/images/    # Recursos estáticos e imágenes de catálogo
├── src/              # Frontend en React + Vite (Puerto 5173)
└── README.md

```

---

## 🛠️ Requisitos Previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

* **Java JDK 17** o superior
* **Node.js 18+** y **npm**
* **XAMPP** (o servidor **MySQL** corriendo en el puerto `3306`)

---

## 🚀 Guía de Instalación y Ejecución

Para utilizar la plataforma correctamente, levanta los servicios en el siguiente orden:

### 1. Encender la Base de Datos (MySQL)

1. Abre el panel de control de **XAMPP** e inicia el módulo **MySQL** (y **Apache** si deseas revisar las tablas en phpMyAdmin).
2. Verifica que exista la base de datos `vulkania_db` (si no existe, créala vacía en `http://localhost/phpmyadmin`; Spring Boot generará las tablas y los datos iniciales automáticamente al arrancar).

### 2. Iniciar el Backend (Spring Boot)

Abre una terminal dentro de la carpeta `backend` y ejecuta:

```bash
cd backend
.\mvnw.cmd spring-boot:run

```

> **Nota (Windows PowerShell):** Si aparece un error de ejecución de scripts, utiliza `cmd /c mvnw.cmd spring-boot:run`.
> El servidor quedará activo en `http://localhost:8080` y cargará automáticamente los usuarios y productos de prueba mediante `DataLoader`.

### 3. Iniciar el Frontend (React + Vite)

Abre una **segunda terminal** en la carpeta raíz del proyecto y ejecuta:

```bash
npm install
npm run dev

```

La aplicación web estará disponible en `http://localhost:5173`.

---

## 🔐 Credenciales de Acceso

El sistema cuenta con autenticación basada en tokens **JWT** y control de acceso por roles (`ADMIN` y `USER`):

| Rol | Correo Electrónico | Contraseña | Permisos |
| --- | --- | --- | --- |
| **Administrador** | `admin@vulkania.cl` | `123456` | Acceso completo al catálogo, compras y **Panel Admin** (`/admin/productos` y `/admin/usuarios`). |
| **Cliente** | `cliente@vulkania.cl` | `123456` | Acceso al catálogo, carrito de compras y generación de pedidos con descuento de stock. |

---

## 🔗 Enlaces Útiles Durante la Ejecución

* **Aplicación Web (Frontend):** `http://localhost:5173`
* **Documentación API (Swagger UI):** `http://localhost:8080/swagger-ui.html`
* **Gestor de Base de Datos (phpMyAdmin):** `http://localhost/phpmyadmin`

---

## 📡 Endpoints Principales de la API

| Método | Ruta | Acceso | Descripción |
| --- | --- | --- | --- |
| `POST` | `/api/auth/login` | Público | Inicia sesión y devuelve el token JWT y rol del usuario. |
| `POST` | `/api/auth/registro` | Público | Registra un nuevo cliente en la base de datos. |
| `GET` | `/api/productos` | Público | Lista todos los cilindros disponibles y su stock actual. |
| `POST` / `PUT` / `DELETE` | `/api/productos` | `ADMIN` | Crea, edita o elimina productos del inventario. |
| `GET` | `/api/usuarios` | `ADMIN` | Lista los usuarios registrados en el sistema. |
| `POST` | `/api/pedidos` | Autenticado | Registra una compra y descuenta automáticamente el stock en MySQL. |

```

```
