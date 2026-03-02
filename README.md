# Sistema de Gestión de Talento

## 📌 Descripción del Proyecto
Aplicación Full-Stack desarrollada para la prueba técnica de gestión de empleados. El sistema permite realizar operaciones CRUD y calcular en tiempo real las proyecciones de **Aguinaldo** y **Prima Vacacional** basándose en la Ley Federal del Trabajo.

## 🏗️ Arquitectura y Decisiones Técnicas

### Backend (Java / Spring Boot)
* **Arquitectura en Capas:** Se implementó el Principio de Responsabilidad Única separando la lógica HTTP (`EmpleadoController`) de la lógica de negocio y cálculos matemáticos (`EmpleadoService`).
* **Borrado Lógico:** Para mantener la integridad referencial y el historial financiero de la empresa, la eliminación de un empleado no ejecuta un `DELETE` en la base de datos, sino un `UPDATE` (cambio de estado `activo = false`).
* **Precisión:** Se eligió Java por su tipado fuerte, garantizando precisión en los cálculos financieros (salarios y prestaciones).

### Frontend (Angular)
* **Estado Reactivo:** Implementación de `Signals` de Angular para lograr actualizaciones automaticas. Esto permite que el cálculo de prestaciones se refleje instantáneamente sin recargar la página.
* **UX/UI:** Diseño responsivo con Bootstrap, incluyendo validación visual de formularios para evitar el registro de datos vacíos o salarios en cero.

### Base de Datos
* **PostgreSQL:** Conexión nativa a través de Spring Data JPA.

## 🚀 Cómo ejecutar el proyecto
1. Clonar el repositorio.
2. Configurar las credenciales de PostgreSQL en `application.properties`:
   - `spring.datasource.url=jdbc:postgresql://localhost:5432/tu_base_de_datos`
   - `spring.datasource.username=tu_usuario`
   - `spring.datasource.password=tu_password`
3. Ejecutar el Backend desde el IDE (o usando Maven).
4. En la carpeta del Frontend, ejecutar `npm install` y luego `ng serve`.

## 🔮 Futuras Mejoras y Calidad de Código
Si este proyecto escalara a un entorno de producción, las siguientes fases incluirían:
* **Análisis Estático:** Integración de **ESLint** en Angular y **SonarQube** en Spring Boot para unificar el estilo de código del equipo y prevenir vulnerabilidades.
* **Pruebas Automatizadas:** Implementación de JUnit para blindar las fórmulas matemáticas del Aguinaldo ante futuros cambios en la ley.