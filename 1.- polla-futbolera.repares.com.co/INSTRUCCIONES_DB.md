# Guía de Configuración de Base de Datos y Backend (MySQL - cPanel)

Este proyecto ha sido migrado de `localStorage` a una base de datos **MySQL** con un backend en **PHP**.

## Pasos para cPanel:

### 1. Preparar la Base de Datos:
1.  Entra a tu cPanel y ve a **"MySQL Databases"**.
2.  Crea una base de datos llamada `FerrePolla-Futbolera`.
3.  Crea un usuario llamado `admin-ferrepolla-futbolera` con la contraseña que definiste.
4.  Asigna el usuario a la base de datos con **TODOS LOS PRIVILEGIOS**.
5.  Entra a **"phpMyAdmin"**, selecciona la base de datos y usa la pestaña **"Import"** para subir el archivo `database.sql` que está en la raíz del proyecto.

### 2. Desplegar el Backend (API):
1.  Sube la carpeta `api/` a tu servidor (normalmente dentro de `public_html/`).
2.  Asegúrate de que el archivo `api/config.php` tenga las credenciales correctas. Si cambiaste la contraseña, actualízala allí.
3.  **Importante:** Los archivos PHP ya incluyen los encabezados CORS para permitir peticiones desde tu frontend de React.

### 3. Cargar Datos de Clientes:
1.  Como solicitaste, los datos de los clientes (NIT/Cédula y Nombre) deben subirse manualmente a la tabla `clientes`.
2.  Puedes hacerlo desde phpMyAdmin usando la pestaña **"Insert"** o importando un archivo CSV/Excel directamente a la tabla.
3.  **Estructura de la tabla clientes:**
    - `id`: Autoincremental.
    - `cedula`: NIT o Cédula del cliente (campo único).
    - `nombre`: Nombre completo del cliente.
    - `is_admin`: 0 para clientes, 1 para administradores.

## Funcionamiento del Sistema:
- **Login:** El sistema consulta la tabla `clientes` por el campo `cedula`. Si no existe, no permite el ingreso.
- **Partidos:** Se cargan desde la tabla `partidos`.
- **Predicciones:** Se guardan en la tabla `predicciones` vinculadas al ID del cliente. Solo se pueden guardar una vez.
- **Administración:** El usuario con cédula `1185330Jp` tiene acceso al panel para cargar resultados oficiales.

## Notas Técnicas:
- El frontend usa **Axios** para comunicarse con la carpeta `/api/`.
- Se ha eliminado el uso de `localStorage` para las predicciones y resultados, garantizando que todo sea persistente en el servidor.
