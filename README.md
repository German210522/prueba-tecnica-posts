# Posts & Comments Manager - Prueba Técnica Full Stack

Solución completa Full Stack desarrollada con **Angular 18+ (Signals)** y **NestJS**.
Este proyecto implementa una arquitectura limpia, modular y escalable, cumpliendo con el **100% de los requerimientos** y todos los **puntos extra** solicitados en la prueba.

## 🚀 Características y Extras Implementados

### Backend (NestJS + MongoDB)
- **Autenticación JWT:** Sistema seguro de Login y Registro con protección de rutas (Guards) y encriptación de contraseñas (Bcrypt).
- **Arquitectura Limpia:** Separación estricta de Controladores, Servicios, DTOs, Schemas e Interfaces.
- **Dockerización Completa:** `docker-compose` configurado para orquestar la API y la Base de Datos en contenedores.
- **Paginación Real:** Endpoints optimizados que aceptan parámetros `page` y `limit` para manejar grandes volúmenes de datos.
- **Interceptores:** Monitoreo del tiempo de respuesta del servidor (`X-Execution-Time`).
- **Carga Masiva:** Endpoint dedicado (`/posts/bulk`) para importar múltiples registros simultáneamente.
- **Tests Unitarios:** Pruebas automatizadas para asegurar la calidad de los servicios críticos.

### Frontend (Angular 18)
- **Signals:** Uso del nuevo sistema reactivo de Angular para un manejo de estado eficiente y sin zonas innecesarias.
- **Standalone Components:** Arquitectura moderna que elimina la necesidad de `NgModules`.
- **UX/UI Profesional:**
  - Diseño moderno con fondos inmersivos y estilo "Glassmorphism".
  - Feedback visual al usuario (Spinners de carga, Estados vacíos, Mensajes de error amigables).
  - Animaciones suaves de transición.
- **Directivas Personalizadas:** `HighlightDirective` para mejorar la interactividad visual.
- **Pipes Personalizados:** `TruncatePipe` para el formateo elegante de textos extensos.

---

## 🛠️ Guía de Instalación y Ejecución

Puedes levantar el proyecto de dos formas: usando Docker (recomendado) o manualmente.

### Opción A: Docker (Recomendada 🐳)
Esta opción levanta automáticamente la base de datos MongoDB y el Backend sin necesidad de configurar nada en tu equipo.

1. Asegúrate de tener **Docker Desktop** instalado y corriendo.
2. Ejecuta el siguiente comando en la raíz del proyecto:

```bash
docker-compose up --build

1. Base de Datos: Debes tener una instancia de MongoDB corriendo localmente en el puerto 27017.

2. Backend (API):

Bash

cd backend
npm install
npm run start:dev
El servidor iniciará en: http://localhost:3000

3. Frontend (Cliente):

Bash

cd frontend
npm install
ng serve
La aplicación estará disponible en: http://localhost:4200

🧪 Cómo Probar la Aplicación
1. Autenticación
El sistema está protegido. Para ver o crear posts, debes iniciar sesión.

Usuario Admin: admin

Contraseña: 123 (También puedes registrar nuevos usuarios usando Postman o el formulario de registro si estuviera habilitado).

2. Colección de Postman
En la raíz del repositorio encontrarás el archivo postman_collection.json.

Importa este archivo en Postman.

Tendrás acceso a todos los endpoints listos para usar (Auth, CRUD, Bulk Upload).

3. Carga Masiva de Datos
Se incluye un archivo carga-masiva.json en la raíz. Úsalo en el endpoint POST /posts/bulk para poblar la base de datos rápidamente.