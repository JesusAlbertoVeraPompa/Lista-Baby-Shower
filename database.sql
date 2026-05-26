-- Script para crear la base de datos y la tabla de regalos
-- Puedes ejecutar esto en tu gestor de MySQL (phpMyAdmin, Workbench, etc.)

CREATE DATABASE IF NOT EXISTS babyshower_db;
USE babyshower_db;

CREATE TABLE IF NOT EXISTS gifts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    imageUrl VARCHAR(500),
    reservedBy VARCHAR(100) DEFAULT NULL,
    reservedAt TIMESTAMP NULL DEFAULT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Usuario por defecto: admin / clave: 123
-- Nota: En producción las claves deben estar encriptadas (password_hash)
INSERT INTO users (username, password) VALUES ('admin', '123');

-- Datos de ejemplo (opcional)
-- INSERT INTO gifts (name, imageUrl) VALUES ('Cochecito de bebé', 'https://via.placeholder.com/150');
-- INSERT INTO gifts (name, imageUrl) VALUES ('Set de mamaderas', 'https://via.placeholder.com/150');
