-- Polla Futbolera 2026 - Repares S.A.
-- Script de Base de Datos para MySQL (cPanel)

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

-- 1. Crear Base de Datos (Si no existe)
-- Nota: En cPanel usualmente ya creas la base de datos con un nombre específico como 'admin_ferrepolla'
-- CREATE DATABASE IF NOT EXISTS `FerrePolla-Futbolera` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- USE `FerrePolla-Futbolera`;

-- 2. Tabla de Clientes (Usuarios)
-- El usuario subirá estos datos manualmente
CREATE TABLE IF NOT EXISTS clientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cedula VARCHAR(20) UNIQUE NOT NULL, -- NIT o Cédula
    nombre VARCHAR(100) NOT NULL,
    tipo VARCHAR(50) DEFAULT NULL,      -- Tipo de cliente (Ej: Vendedor, Cliente, etc)
    is_admin BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_cedula (cedula)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Tabla de Partidos
CREATE TABLE IF NOT EXISTS partidos (
    id INT PRIMARY KEY, -- Usamos el ID del matches.json para consistencia
    fecha_partido DATETIME NOT NULL,
    equipo_a VARCHAR(50) NOT NULL,
    equipo_b VARCHAR(50) NOT NULL,
    grupo VARCHAR(15) NOT NULL,
    estado ENUM('upcoming', 'live', 'finished') DEFAULT 'upcoming',
    resultado ENUM('A', 'B', 'Draw') DEFAULT NULL,
    INDEX idx_estado (estado)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Tabla de Predicciones
CREATE TABLE IF NOT EXISTS predicciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT NOT NULL,
    partido_id INT NOT NULL,
    prediccion ENUM('A', 'B', 'Draw') NOT NULL,
    puntos INT DEFAULT 0,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE CASCADE,
    FOREIGN KEY (partido_id) REFERENCES partidos(id) ON DELETE CASCADE,
    UNIQUE KEY cliente_partido (cliente_id, partido_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Insertar Usuario Administrador Inicial
-- Se usa la cédula proporcionada por el usuario
INSERT INTO clientes (cedula, nombre, is_admin) 
VALUES ('1185330Jp', 'Jesus Vera Pompa', TRUE)
ON DUPLICATE KEY UPDATE nombre = 'Jesus Vera Pompa', is_admin = TRUE;

-- 6. Insertar los 72 Partidos de la Fase de Grupos
-- (Basado en el matches.json original)
INSERT INTO partidos (id, fecha_partido, equipo_a, equipo_b, grupo) VALUES 
(1, '2026-06-11 14:00:00', 'México', 'Sudáfrica', 'Grupo A'),
(2, '2026-06-11 21:00:00', 'Corea del Sur', 'Chequia', 'Grupo A'),
(3, '2026-06-12 14:00:00', 'Canadá', 'Bosnia y Herzegovina', 'Grupo B'),
(4, '2026-06-12 20:00:00', 'Estados Unidos', 'Paraguay', 'Grupo D'),
(5, '2026-06-13 14:00:00', 'Catar', 'Suiza', 'Grupo B'),
(6, '2026-06-13 17:00:00', 'Brasil', 'Marruecos', 'Grupo C'),
(7, '2026-06-13 20:00:00', 'Haití', 'Escocia', 'Grupo C'),
(8, '2026-06-13 23:00:00', 'Australia', 'Turquía', 'Grupo D'),
(9, '2026-06-14 12:00:00', 'Alemania', 'Curazao', 'Grupo E'),
(10, '2026-06-14 15:00:00', 'Países Bajos', 'Japón', 'Grupo F'),
(11, '2026-06-14 18:00:00', 'Costa de Marfil', 'Ecuador', 'Grupo E'),
(12, '2026-06-14 21:00:00', 'Suecia', 'Túnez', 'Grupo F'),
(13, '2026-06-15 11:00:00', 'España', 'Cabo Verde', 'Grupo H'),
(14, '2026-06-15 14:00:00', 'Bélgica', 'Egipto', 'Grupo G'),
(15, '2026-06-15 17:00:00', 'Arabia Saudita', 'Uruguay', 'Grupo H'),
(16, '2026-06-15 20:00:00', 'Irán', 'Nueva Zelanda', 'Grupo G'),
(17, '2026-06-16 14:00:00', 'Francia', 'Senegal', 'Grupo I'),
(18, '2026-06-16 17:00:00', 'Irak', 'Noruega', 'Grupo I'),
(19, '2026-06-16 20:00:00', 'Argentina', 'Argelia', 'Grupo J'),
(20, '2026-06-16 23:00:00', 'Austria', 'Jordania', 'Grupo J'),
(21, '2026-06-17 12:00:00', 'Portugal', 'RD Congo', 'Grupo K'),
(22, '2026-06-17 15:00:00', 'Inglaterra', 'Croacia', 'Grupo L'),
(23, '2026-06-17 18:00:00', 'Ghana', 'Panamá', 'Grupo L'),
(24, '2026-06-17 21:00:00', 'Uzbekistán', 'Colombia', 'Grupo K'),
(25, '2026-06-18 11:00:00', 'Chequia', 'Sudáfrica', 'Grupo A'),
(26, '2026-06-18 14:00:00', 'Suiza', 'Bosnia y Herzegovina', 'Grupo B'),
(27, '2026-06-18 17:00:00', 'Canadá', 'Catar', 'Grupo B'),
(28, '2026-06-18 20:00:00', 'México', 'Corea del Sur', 'Grupo A'),
(29, '2026-06-19 14:00:00', 'Estados Unidos', 'Australia', 'Grupo D'),
(30, '2026-06-19 17:00:00', 'Escocia', 'Marruecos', 'Grupo C'),
(31, '2026-06-19 19:30:00', 'Brasil', 'Haití', 'Grupo C'),
(32, '2026-06-19 22:00:00', 'Turquía', 'Paraguay', 'Grupo D'),
(33, '2026-06-20 12:00:00', 'Países Bajos', 'Suecia', 'Grupo F'),
(34, '2026-06-20 15:00:00', 'Alemania', 'Costa de Marfil', 'Grupo E'),
(35, '2026-06-20 19:00:00', 'Ecuador', 'Curazao', 'Grupo E'),
(36, '2026-06-20 23:00:00', 'Túnez', 'Japón', 'Grupo F'),
(37, '2026-06-21 11:00:00', 'España', 'Arabia Saudita', 'Grupo H'),
(38, '2026-06-21 14:00:00', 'Bélgica', 'Irán', 'Grupo G'),
(39, '2026-06-21 17:00:00', 'Uruguay', 'Cabo Verde', 'Grupo H'),
(40, '2026-06-21 20:00:00', 'Nueva Zelanda', 'Egipto', 'Grupo G'),
(41, '2026-06-22 12:00:00', 'Argentina', 'Austria', 'Grupo J'),
(42, '2026-06-22 16:00:00', 'Francia', 'Irak', 'Grupo I'),
(43, '2026-06-22 19:00:00', 'Noruega', 'Senegal', 'Grupo I'),
(44, '2026-06-22 22:00:00', 'Jordania', 'Argelia', 'Grupo J'),
(45, '2026-06-23 12:00:00', 'Portugal', 'Uzbekistán', 'Grupo K'),
(46, '2026-06-23 15:00:00', 'Inglaterra', 'Ghana', 'Grupo L'),
(47, '2026-06-23 18:00:00', 'Panamá', 'Croacia', 'Grupo L'),
(48, '2026-06-23 21:00:00', 'Colombia', 'RD Congo', 'Grupo K'),
(49, '2026-06-24 14:00:00', 'Suiza', 'Canadá', 'Grupo B'),
(50, '2026-06-24 14:00:00', 'Bosnia y Herzegovina', 'Catar', 'Grupo B'),
(51, '2026-06-24 17:00:00', 'Marruecos', 'Haití', 'Grupo C'),
(52, '2026-06-24 17:00:00', 'Escocia', 'Brasil', 'Grupo C'),
(53, '2026-06-24 20:00:00', 'Sudáfrica', 'Corea del Sur', 'Grupo A'),
(54, '2026-06-24 20:00:00', 'Chequia', 'México', 'Grupo A'),
(55, '2026-06-25 15:00:00', 'Curazao', 'Costa de Marfil', 'Grupo E'),
(56, '2026-06-25 15:00:00', 'Ecuador', 'Alemania', 'Grupo E'),
(57, '2026-06-25 18:00:00', 'Túnez', 'Países Bajos', 'Grupo F'),
(58, '2026-06-25 18:00:00', 'Japón', 'Suecia', 'Grupo F'),
(59, '2026-06-25 21:00:00', 'Turquía', 'Estados Unidos', 'Grupo D'),
(60, '2026-06-25 21:00:00', 'Paraguay', 'Australia', 'Grupo D'),
(61, '2026-06-26 14:00:00', 'Noruega', 'Francia', 'Grupo I'),
(62, '2026-06-26 14:00:00', 'Senegal', 'Irak', 'Grupo I'),
(63, '2026-06-26 19:00:00', 'Cabo Verde', 'Arabia Saudita', 'Grupo H'),
(64, '2026-06-26 19:00:00', 'Uruguay', 'España', 'Grupo H'),
(65, '2026-06-26 22:00:00', 'Nueva Zelanda', 'Bélgica', 'Grupo G'),
(66, '2026-06-26 22:00:00', 'Egipto', 'Irán', 'Grupo G'),
(67, '2026-06-27 16:00:00', 'Panamá', 'Inglaterra', 'Grupo L'),
(68, '2026-06-27 16:00:00', 'Croacia', 'Ghana', 'Grupo L'),
(69, '2026-06-27 18:30:00', 'Colombia', 'Portugal', 'Grupo K'),
(70, '2026-06-27 18:30:00', 'RD Congo', 'Uzbekistán', 'Grupo K'),
(71, '2026-06-27 21:00:00', 'Argelia', 'Austria', 'Grupo J'),
(72, '2026-06-27 21:00:00', 'Jordania', 'Argentina', 'Grupo J')
ON DUPLICATE KEY UPDATE 
    fecha_partido = VALUES(fecha_partido), 
    equipo_a = VALUES(equipo_a), 
    equipo_b = VALUES(equipo_b), 
    grupo = VALUES(grupo);

COMMIT;
