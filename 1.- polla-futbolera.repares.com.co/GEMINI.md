# Polla Futbolera - Copa Mundial 2026

## Descripción
Aplicación web construida con React para gestionar una "polla" (porra/quiniela) futbolera para el Mundial 2026, integrada con una base de datos MySQL.

## Arquitectura y Convenciones
- **Frontend:** React + Vite.
- **Estilos:** CSS Vanilla siguiendo la Identidad Corporativa local.
- **Base de Datos:** MySQL (cPanel).
- **Seguridad:** Validación de usuarios por cédula/NIT. Perfil de administrador para resultados.

## Flujo de Usuario
1. Ingreso con Cédula/NIT.
2. Consulta de nombre en BD.
3. Visualización de partidos con estados dinámicos (Verde: En curso, Gris: Próximo, Azul: Completado).
4. Registro de predicciones (una única vez).
5. Consulta de resultados y descarga de Excel (al finalizar).

## Administración
- Usuario: `1185330Jp` (Jesus Vera Pompa).
- Funcionalidad: Carga de resultados oficiales.
