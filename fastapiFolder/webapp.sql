-- phpMyAdmin SQL Dump
-- version 5.1.1deb5ubuntu1
-- https://www.phpmyadmin.net/
--
-- Servidor: localhost:3306
-- Tiempo de generación: 06-04-2025 a las 18:46:24
-- Versión del servidor: 10.6.21-MariaDB-0ubuntu0.22.04.2
-- Versión de PHP: 8.1.2-1ubuntu2.21

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `webapp`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `ADMINISTRADOR`
--

CREATE TABLE `ADMINISTRADOR` (
  `ID_ADMIN` int(11) NOT NULL,
  `DNI` varchar(20) NOT NULL,
  `EMAIL` varchar(100) NOT NULL,
  `NOMBRE` varchar(50) NOT NULL,
  `APELLIDOS` varchar(100) NOT NULL,
  `FECHA_NACIMIENTO` date DEFAULT NULL,
  `PAIS` varchar(50) DEFAULT NULL,
  `CODIGO_POSTAL` varchar(10) DEFAULT NULL,
  `TELEFONO` varchar(20) NOT NULL,
  `CONTRASEÑA` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `ADMINISTRADOR`
--

INSERT INTO `ADMINISTRADOR` (`ID_ADMIN`, `DNI`, `EMAIL`, `NOMBRE`, `APELLIDOS`, `FECHA_NACIMIENTO`, `PAIS`, `CODIGO_POSTAL`, `TELEFONO`, `CONTRASEÑA`) VALUES
(1, '99999999X', 'admin@example.com', 'Admin', 'Principal', '1980-05-05', 'España', '28010', '600123456', '713bfda78870bf9d1b261f565286f85e97ee614efe5f0faf7c34e7ca4f65baca');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `BILLETE`
--

CREATE TABLE `BILLETE` (
  `ID_BILLETE` int(11) NOT NULL,
  `ID_VIAJE` int(11) NOT NULL,
  `ID_USUARIO` int(11) NOT NULL,
  `ASIENTO` int(3) NOT NULL,
  `VAGON` int(2) NOT NULL,
  `ESTADO` varchar(15) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `ESTACION`
--

CREATE TABLE `ESTACION` (
  `NOMBRE` varchar(100) NOT NULL,
  `CIUDAD` varchar(50) NOT NULL,
  `CODIGO_POSTAL` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `ESTACION`
--

INSERT INTO `ESTACION` ( `NOMBRE`, `CIUDAD`, `CODIGO_POSTAL`) VALUES
('Atocha', 'Madrid', '21217'),
('Chamartín', 'Madrid', '17619'),
('Sol', 'Madrid', '16231'),
('Nuevos Ministerios', 'Madrid', '45705'),
('Principe Pío', 'Madrid', '47210'),
('Sants', 'Barcelona', '32351'),
('Passeig de Gràcia', 'Barcelona', '31203'),
('Estació de França', 'Barcelona', '25124'),
('Clot', 'Barcelona', '46499'),
( 'Arc de Triomf', 'Barcelona', '31611'),
( 'Nord', 'Valencia', '41056'),
( 'Joaquín Sorolla', 'Valencia', '35006'),
( 'Cabanyal', 'Valencia', '19533'),
( 'Fuente San Luis', 'Valencia', '19642'),
( 'Xàtiva', 'Valencia', '45730'),
( 'Santa Justa', 'Sevilla', '40232'),
( 'San Bernardo', 'Sevilla', '45455'),
( 'Virgen del Rocío', 'Sevilla', '22922'),
( 'Dos Hermanas', 'Sevilla', '33416'),
( 'La Rinconada', 'Sevilla', '27172'),
( 'Abando', 'Bilbao', '18903'),
( 'San Mamés', 'Bilbao', '51792'),
( 'Zabalburu', 'Bilbao', '26433'),
( 'Amézola', 'Bilbao', '43012'),
( 'Basurto', 'Bilbao', '38278'),
( 'María Zambrano', 'Málaga', '45672'),
( 'Victoria Kent', 'Málaga', '15188'),
( 'Aeropuerto', 'Málaga', '38397'),
( 'Los Prados', 'Málaga', '11308'),
( 'El Pinillo', 'Málaga', '47993'),
( 'Delicias', 'Zaragoza', '45662'),
( 'Goya', 'Zaragoza', '37623'),
( 'Portillo', 'Zaragoza', '51101'),
( 'Miraflores', 'Zaragoza', '42651'),
( 'Utebo', 'Zaragoza', '23225'),
( 'Terminal', 'Alicante', '22019'),
( 'San Gabriel', 'Alicante', '29320'),
( 'Elche', 'Alicante', '28924'),
( 'Villena', 'Alicante', '48318'),
( 'Elda-Petrer', 'Alicante', '41391'),
( 'Andaluces', 'Granada', '43715'),
( 'Fuente Nueva', 'Granada', '24512'),
( 'Albolote', 'Granada', '51549'),
( 'Armilla', 'Granada', '35222'),
( 'Maracena', 'Granada', '15171'),
( 'Central', 'Córdoba', '28674'),
( 'Campus Rabanales', 'Córdoba', '26011'),
( 'El Higuerón', 'Córdoba', '32564'),
( 'Alcolea', 'Córdoba', '20295'),
( 'Villarrubia', 'Córdoba', '40028'),
( 'Jaén', 'Jaén', '23001'),
( 'Andújar', 'Andújar', '23740'),
( 'Espeluy', 'Espeluy', '23628');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `HISTORIAL`
--

CREATE TABLE `HISTORIAL` (
  `ID_HISTORIAL` int(11) NOT NULL,
  `ID_USUARIO` int(11) NOT NULL,
  `ID_BILLETE` int(11) NOT NULL

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `TREN`
--

CREATE TABLE `TREN` (
  `MATRICULA` varchar(20) NOT NULL,
  `VAGON` int(11) NOT NULL,
  `ASIENTO` int(11) NOT NULL,
  PRIMARY KEY (`MATRICULA`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `TREN`
--

INSERT INTO `TREN` (`MATRICULA`, `VAGON`, `ASIENTO`) VALUES
('TENFE0001', 11, 550),
('TENFE0002', 13, 520),
('TENFE0003', 13, 520),
('TENFE0004', 14, 700),
('TENFE0005', 8, 480),
('TENFE0006', 8, 320),
('TENFE0007', 7, 420),
('TENFE0008', 9, 360),
('TENFE0009', 9, 360),
('TENFE0010', 14, 560),
('TENFE0011', 12, 720),
('TENFE0012', 15, 900),
('TENFE0013', 14, 700),
('TENFE0014', 3, 780),
('TENFE0015', 11, 660),
('TENFE0016', 15, 750),
('TENFE0017', 14, 700),
('TENFE0018', 8, 480),
('TENFE0019', 10, 600),
('TENFE0020', 10, 500),
('TENFE0021', 7, 350),
('TENFE0022', 7, 420),
('TENFE0023', 13, 650),
('TENFE0024', 10, 500),
('TENFE0025', 6, 300),
('TENFE0026', 15, 600),
('TENFE0027', 10, 400),
('TENFE0028', 14, 840),
('TENFE0029', 15, 900),
('TENFE0030', 10, 400),
('TENFE0031', 11, 550),
('TENFE0032', 12, 480),
('TENFE0033', 9, 540),
('TENFE0034', 15, 750),
('TENFE0035', 10, 400),
('TENFE0036', 9, 540),
('TENFE0037', 14, 700),
('TENFE0038', 15, 600),
('TENFE0039', 15, 750),
('TENFE0040', 10, 500),
('TENFE0041', 8, 320),
('TENFE0042', 14, 560),
('TENFE0043', 13, 780),
('TENFE0044', 11, 550),
('TENFE0045', 15, 750),
('TENFE0046', 5, 200),
('TENFE0047', 14, 560),
('TENFE0048', 10, 400),
('TENFE0049', 9, 540),
('TENFE0050', 10, 600),
('TENFE0051', 7, 280),
('TENFE0052', 8, 320),
('TENFE0053', 13, 520),
('TENFE0054', 13, 780),
('TENFE0055', 7, 420),
('TENFE0056', 13, 780),
('TENFE0057', 12, 720),
('TENFE0058', 12, 480),
('TENFE0059', 8, 400),
('TENFE0060', 7, 280),
('TENFE0061', 12, 720),
('TENFE0062', 8, 480),
('TENFE0063', 8, 480),
('TENFE0064', 8, 400),
('TENFE0065', 8, 400),
('TENFE0066', 15, 750),
('TENFE0067', 11, 660),
('TENFE0068', 8, 320),
('TENFE0069', 6, 360),
('TENFE0070', 10, 400),
('TENFE0071', 11, 660),
('TENFE0072', 11, 440),
('TENFE0073', 11, 440),
('TENFE0074', 12, 600),
('TENFE0075', 13, 650),
('TENFE0076', 8, 320),
('TENFE0077', 7, 350),
('TENFE0078', 8, 400),
('TENFE0079', 14, 560),
('TENFE0080', 12, 600);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `USUARIO`
--

CREATE TABLE `USUARIO` (
  `ID_USUARIO` int(11) NOT NULL AUTO_INCREMENT,
  `DNI` varchar(20) NOT NULL,
  `EMAIL` varchar(100) NOT NULL,
  `CONTRASEÑA` varchar(255) NOT NULL,
  `TELEFONO` varchar(20) NOT NULL,
  `NOMBRE` varchar(50) NOT NULL,
  `APELLIDOS` varchar(100) NOT NULL,
  `FECHA_NACIMIENTO` date DEFAULT NULL,
  `PAIS` varchar(50) DEFAULT NULL,
  `CODIGO_POSTAL` varchar(10) DEFAULT NULL,
  PRIMARY KEY (`ID_USUARIO`) 
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `USUARIO`
--

INSERT INTO `USUARIO` (`DNI`, `EMAIL`, `CONTRASEÑA`, `TELEFONO`, `NOMBRE`, `APELLIDOS`, `FECHA_NACIMINETO`, `PAIS`, `CODIGO_POSTAL`) VALUES
('12345678A', 'usuario1@example.com', '0b14d501a594442a01c6859541bcb3e8164d183d32937b851835442f69d5c94e', '612345678', 'Juan', 'Perez', '1990-01-01', 'España', '28001'),
('87654321B', 'usuario2@example.com', '6cf615d5bcaac778352a8f1f3360d23f02f34ec182e259897fd6ce485d7870d4', '623456789', 'Ana', 'Lopez', '1985-02-15', 'España', '28002'),
('11223344C', 'usuario3@example.com', '5906ac361a137e2d286465cd6588ebb5ac3f5ae955001100bc41577c3d751764', '634567890', 'Carlos', 'Gomez', '1992-03-20', 'España', '28003');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `VIAJE`
--

CREATE TABLE `VIAJE` (
  `ID_VIAJE` int(11) NOT NULL,
  `ORIGEN` varchar(100) NOT NULL,
  `DESTINO` varchar(100) NOT NULL,
  `MATRICULA_TREN` varchar(20) NOT NULL,
  `FECHA` date NOT NULL,
  `PRECIO` float NOT NULL,
  `HORA` varchar(5) NOT NULL,
  `RETRASO` tinyint(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `VIAJE`
--

INSERT INTO `VIAJE`(`ID_VIAJE`, `ORIGEN`, `DESTINO`, `MATRICULA_TREN`, `FECHA`, `PRECIO`, `HORA`, `RETRASO`) VALUES
(1, 'Albolote', 'Utebo', 'TENFE0077', '2025-06-10', 86.76, '19:30', 0),
(2, 'Virgen del Rocío', 'Villena', 'TENFE0020', '2025-06-02', 51.98, '22:30', 0),
(3, 'Terminal', 'Villarrubia', 'TENFE0012', '2025-06-17', 93.19, '12:45', 0),
(4, 'Terminal', 'Los Prados', 'TENFE0021', '2025-04-17', 22.34, '11:45', 0),
(5, 'Portillo', 'El Pinillo', 'TENFE0040', '2025-05-15', 110.75, '13:30', 0),
(6, 'Villarrubia', 'Central', 'TENFE0003', '2025-06-12', 30.76, '10:15', 0),
(7, 'Arc de Triomf', 'Alcolea', 'TENFE0019', '2025-04-29', 91.65, '10:15', 0),
(8, 'Portillo', 'Alcolea', 'TENFE0050', '2025-05-15', 64.69, '19:00', 0),
(9, 'Cabanyal', 'Fuente San Luis', 'TENFE0011', '2025-05-29', 64.8, '07:30', 0),
(10, 'Aeropuerto', 'San Gabriel', 'TENFE0006', '2025-06-07', 143.12, '12:00', 0),
(11, 'Utebo', 'Maracena', 'TENFE0016', '2025-04-11', 92.9, '11:00', 0),
(12, 'Dos Hermanas', 'Abando', 'TENFE0013', '2025-07-04', 70.79, '21:15', 0),
(13, 'María Zambrano', 'Alcolea', 'TENFE0056', '2025-05-02', 62.35, '20:30', 0),
(14, 'Jaén', 'Terminal', 'TENFE0030', '2025-07-04', 147.88, '09:45', 0),
(15, 'Utebo', 'Sants', 'TENFE0044', '2025-06-20', 63.99, '09:00', 0),
(16, 'San Bernardo', 'San Gabriel', 'TENFE0072', '2025-06-29', 101.93, '20:45', 0),
(17, 'San Mamés', 'Sol', 'TENFE0037', '2025-05-23', 140.53, '07:00', 0),
(18, 'Sants', 'Goya', 'TENFE0029', '2025-06-25', 139.89, '08:45', 0),
(19, 'Villena', 'Clot', 'TENFE0067', '2025-06-29', 57.77, '09:45', 0),
(20, 'Armilla', 'Zabalburu', 'TENFE0063', '2025-07-02', 100.78, '20:45', 0),
(21, 'Nord', 'Estació de França', 'TENFE0025', '2025-05-29', 36.47, '16:15', 0),
(22, 'Central', 'Espeluy', 'TENFE0015', '2025-06-02', 56.79, '14:30', 0),
(23, 'Santa Justa', 'Principe Pío', 'TENFE0042', '2025-06-15', 22.63, '07:15', 0),
(24, 'Arc de Triomf', 'Abando', 'TENFE0015', '2025-06-04', 129.71, '09:15', 0),
(25, 'Atocha', 'Arc de Triomf', 'TENFE0028', '2025-04-15', 61.72, '15:15', 0),
(26, 'Portillo', 'Villena', 'TENFE0038', '2025-05-19', 58.53, '08:45', 0),
(27, 'Elche', 'Jaén', 'TENFE0012', '2025-04-27', 51.64, '08:00', 0),
(28, 'Arc de Triomf', 'María Zambrano', 'TENFE0078', '2025-06-25', 114.24, '06:45', 0),
(29, 'Central', 'Elda-Petrer', 'TENFE0007', '2025-05-21', 46.07, '18:00', 0),
(30, 'Terminal', 'Xàtiva', 'TENFE0070', '2025-04-21', 100.1, '21:00', 0),
(31, 'Aeropuerto', 'María Zambrano', 'TENFE0005', '2025-05-12', 123.81, '08:00', 0),
(32, 'Cabanyal', 'Passeig de Gràcia', 'TENFE0026', '2025-05-26', 99.36, '22:00', 0),
(33, 'La Rinconada', 'Espeluy', 'TENFE0008', '2025-06-09', 115.43, '12:45', 0),
(34, 'Abando', 'Armilla', 'TENFE0072', '2025-05-19', 74.44, '22:45', 0),
(35, 'San Mamés', 'Miraflores', 'TENFE0014', '2025-04-27', 53.44, '11:45', 0),
(36, 'Miraflores', 'Virgen del Rocío', 'TENFE0016', '2025-04-15', 129.96, '17:00', 0),
(37, 'Albolote', 'San Gabriel', 'TENFE0066', '2025-04-17', 32.93, '15:15', 0),
(38, 'Joaquín Sorolla', 'Utebo', 'TENFE0070', '2025-04-19', 81.42, '06:00', 0),
(39, 'Goya', 'La Rinconada', 'TENFE0012', '2025-05-14', 138.04, '06:15', 0),
(40, 'Sol', 'Alcolea', 'TENFE0060', '2025-06-02', 50.76, '19:15', 0),
(41, 'Santa Justa', 'Delicias', 'TENFE0019', '2025-06-21', 76.02, '06:30', 0),
(42, 'Jaén', 'Santa Justa', 'TENFE0016', '2025-04-17', 144.19, '10:00', 0),
(43, 'Utebo', 'Sol', 'TENFE0013', '2025-05-01', 131.07, '22:15', 0),
(44, 'Delicias', 'San Bernardo', 'TENFE0043', '2025-05-06', 47.73, '15:15', 0),
(45, 'Espeluy', 'Portillo', 'TENFE0019', '2025-06-24', 129.99, '12:30', 0),
(46, 'Santa Justa', 'Elda-Petrer', 'TENFE0004', '2025-04-25', 141.46, '22:15', 0),
(47, 'Abando', 'Miraflores', 'TENFE0024', '2025-06-05', 82.64, '20:30', 0),
(48, 'Basurto', 'Sol', 'TENFE0025', '2025-06-07', 81.66, '22:00', 0),
(49, 'Dos Hermanas', 'Jaén', 'TENFE0014', '2025-05-10', 91.36, '13:45', 0),
(50, 'Villena', 'Amézola', 'TENFE0007', '2025-05-10', 88.26, '21:15', 0),
(51, 'Alcolea', 'Espeluy', 'TENFE0034', '2025-06-17', 105.93, '13:00', 0),
(52, 'Central', 'Villarrubia', 'TENFE0080', '2025-04-14', 55.19, '21:15', 0),
(53, 'Campus Rabanales', 'Goya', 'TENFE0038', '2025-06-27', 65.26, '19:30', 0),
(54, 'Alcolea', 'Fuente Nueva', 'TENFE0015', '2025-06-03', 16.27, '13:00', 0),
(55, 'Santa Justa', 'Arc de Triomf', 'TENFE0058', '2025-06-24', 87.42, '20:45', 0),
(56, 'El Higuerón', 'Terminal', 'TENFE0024', '2025-06-01', 78.62, '07:30', 0),
(57, 'Aeropuerto', 'Albolote', 'TENFE0039', '2025-04-18', 111.07, '19:45', 0),
(58, 'Terminal', 'Alcolea', 'TENFE0002', '2025-06-18', 115.11, '19:00', 0),
(59, 'Virgen del Rocío', 'San Mamés', 'TENFE0015', '2025-04-12', 96.72, '18:45', 0),
(60, 'María Zambrano', 'Nord', 'TENFE0049', '2025-04-19', 87.58, '19:00', 0),
(61, 'Central', 'Delicias', 'TENFE0018', '2025-04-24', 66.55, '19:30', 0),
(62, 'Atocha', 'María Zambrano', 'TENFE0029', '2025-05-05', 129.02, '13:15', 0),
(63, 'Passeig de Gràcia', 'Elche', 'TENFE0060', '2025-06-10', 115.64, '18:00', 0),
(64, 'Fuente San Luis', 'Sants', 'TENFE0072', '2025-05-31', 42.61, '12:30', 0),
(65, 'Nuevos Ministerios', 'Maracena', 'TENFE0052', '2025-04-28', 123.99, '08:45', 0),
(66, 'Elche', 'Joaquín Sorolla', 'TENFE0023', '2025-04-26', 27.88, '19:45', 0),
(67, 'Goya', 'Fuente Nueva', 'TENFE0026', '2025-05-21', 73.8, '11:15', 0),
(68, 'La Rinconada', 'Villena', 'TENFE0014', '2025-04-12', 50.7, '18:15', 0),
(69, 'Elche', 'Cabanyal', 'TENFE0065', '2025-07-02', 117.33, '13:30', 0),
(70, 'Campus Rabanales', 'Basurto', 'TENFE0007', '2025-06-09', 123.03, '11:15', 0),
(71, 'Clot', 'Xàtiva', 'TENFE0054', '2025-05-15', 148.03, '17:00', 0),
(72, 'Armilla', 'María Zambrano', 'TENFE0044', '2025-05-15', 70.15, '13:15', 0),
(73, 'Aeropuerto', 'Delicias', 'TENFE0058', '2025-05-07', 144.41, '12:00', 0),
(74, 'Joaquín Sorolla', 'Goya', 'TENFE0047', '2025-06-14', 88.39, '09:00', 0),
(75, 'Amézola', 'San Gabriel', 'TENFE0074', '2025-05-19', 134.04, '18:30', 0),
(76, 'Jaén', 'San Gabriel', 'TENFE0006', '2025-06-01', 135.87, '07:45', 0),
(77, 'Basurto', 'Andújar', 'TENFE0032', '2025-06-04', 148.62, '10:30', 0),
(78, 'El Pinillo', 'Espeluy', 'TENFE0022', '2025-04-23', 85.5, '20:15', 0),
(79, 'San Mamés', 'Villarrubia', 'TENFE0028', '2025-07-02', 44.55, '13:15', 0),
(80, 'Terminal', 'Aeropuerto', 'TENFE0069', '2025-06-24', 112.3, '13:30', 0),
(81, 'Elda-Petrer', 'Victoria Kent', 'TENFE0051', '2025-06-23', 68.5, '18:15', 0),
(82, 'Fuente San Luis', 'Victoria Kent', 'TENFE0062', '2025-06-25', 68.78, '10:30', 0),
(83, 'Zabalburu', 'Joaquín Sorolla', 'TENFE0024', '2025-05-26', 44.53, '18:45', 0),
(84, 'Utebo', 'Zabalburu', 'TENFE0044', '2025-06-30', 38.8, '20:45', 0),
(85, 'El Pinillo', 'Fuente San Luis', 'TENFE0010', '2025-05-16', 139.54, '16:45', 0),
(86, 'Terminal', 'Estació de França', 'TENFE0002', '2025-05-03', 142.93, '20:00', 0),
(87, 'Passeig de Gràcia', 'Joaquín Sorolla', 'TENFE0011', '2025-04-29', 126.84, '14:00', 0),
(88, 'Virgen del Rocío', 'Albolote', 'TENFE0024', '2025-06-24', 75.65, '12:45', 0),
(89, 'Virgen del Rocío', 'Clot', 'TENFE0030', '2025-05-30', 45.43, '16:30', 0),
(90, 'Aeropuerto', 'Delicias', 'TENFE0077', '2025-05-29', 64.38, '10:45', 0),
(91, 'Santa Justa', 'Xàtiva', 'TENFE0034', '2025-07-01', 133.72, '08:30', 0),
(92, 'Los Prados', 'San Bernardo', 'TENFE0050', '2025-05-28', 95.71, '06:30', 0),
(93, 'Zabalburu', 'Cabanyal', 'TENFE0012', '2025-06-16', 78.81, '17:30', 0),
(94, 'San Gabriel', 'El Higuerón', 'TENFE0065', '2025-05-13', 56.31, '09:30', 0),
(95, 'Campus Rabanales', 'Aeropuerto', 'TENFE0009', '2025-06-14', 75.09, '11:45', 0),
(96, 'Andújar', 'Amézola', 'TENFE0005', '2025-05-21', 67.75, '14:30', 0),
(97, 'La Rinconada', 'Abando', 'TENFE0075', '2025-04-28', 116.99, '17:00', 0),
(98, 'Atocha', 'Joaquín Sorolla', 'TENFE0077', '2025-06-24', 52.08, '12:45', 0),
(99, 'San Mamés', 'Terminal', 'TENFE0033', '2025-06-07', 134.18, '14:15', 0),
(100, 'Estació de França', 'Arc de Triomf', 'TENFE0039', '2025-06-18', 43.44, '15:00', 0),
(101, 'Elche', 'Campus Rabanales', 'TENFE0043', '2025-06-25', 114.91, '11:00', 0),
(102, 'Zabalburu', 'Delicias', 'TENFE0042', '2025-06-24', 81.52, '15:30', 0),
(103, 'Villena', 'Arc de Triomf', 'TENFE0065', '2025-05-05', 27.44, '13:30', 0),
(104, 'Principe Pío', 'Andújar', 'TENFE0043', '2025-04-10', 45.73, '06:30', 0),
(105, 'Terminal', 'San Gabriel', 'TENFE0050', '2025-06-03', 25.45, '17:15', 0),
(106, 'San Gabriel', 'Cabanyal', 'TENFE0059', '2025-06-01', 145.86, '21:45', 0),
(107, 'Goya', 'Andaluces', 'TENFE0068', '2025-05-24', 67.9, '08:00', 0),
(108, 'Delicias', 'Clot', 'TENFE0033', '2025-05-12', 65.35, '21:15', 0),
(109, 'Miraflores', 'Alcolea', 'TENFE0013', '2025-05-31', 105.55, '11:15', 0),
(110, 'Villena', 'Albolote', 'TENFE0069', '2025-06-03', 140.95, '11:00', 0),
(111, 'Arc de Triomf', 'Aeropuerto', 'TENFE0037', '2025-05-16', 65.01, '12:15', 0),
(112, 'Zabalburu', 'Santa Justa', 'TENFE0029', '2025-04-09', 75.79, '10:00', 0),
(113, 'San Gabriel', 'Fuente San Luis', 'TENFE0068', '2025-07-05', 142.92, '10:30', 0),
(114, 'Villena', 'Atocha', 'TENFE0025', '2025-05-19', 129.07, '20:00', 0),
(115, 'Andaluces', 'Cabanyal', 'TENFE0003', '2025-05-15', 89.39, '17:15', 0),
(116, 'Jaén', 'Utebo', 'TENFE0048', '2025-05-22', 48.0, '21:45', 0),
(117, 'Utebo', 'Passeig de Gràcia', 'TENFE0021', '2025-06-06', 76.84, '16:00', 0),
(118, 'María Zambrano', 'Delicias', 'TENFE0042', '2025-05-20', 46.02, '20:00', 0),
(119, 'Victoria Kent', 'Miraflores', 'TENFE0053', '2025-05-05', 149.22, '10:45', 0),
(120, 'Alcolea', 'Abando', 'TENFE0046', '2025-06-22', 93.37, '07:00', 0),
(121, 'Estació de França', 'Villena', 'TENFE0019', '2025-06-23', 148.09, '13:00', 0),
(122, 'Amézola', 'Cabanyal', 'TENFE0055', '2025-05-15', 36.84, '13:30', 0),
(123, 'Andaluces', 'Joaquín Sorolla', 'TENFE0077', '2025-06-16', 34.89, '22:15', 0),
(124, 'Basurto', 'Delicias', 'TENFE0034', '2025-06-14', 142.62, '10:15', 0),
(125, 'Andújar', 'Cabanyal', 'TENFE0011', '2025-04-17', 43.61, '21:15', 0),
(126, 'Atocha', 'Portillo', 'TENFE0050', '2025-04-24', 109.62, '18:00', 0),
(127, 'La Rinconada', 'Fuente San Luis', 'TENFE0072', '2025-07-03', 68.12, '09:30', 0),
(128, 'San Gabriel', 'Sol', 'TENFE0017', '2025-06-03', 85.48, '15:45', 0),
(129, 'Campus Rabanales', 'El Higuerón', 'TENFE0012', '2025-05-25', 103.29, '13:30', 0),
(130, 'Alcolea', 'Amézola', 'TENFE0018', '2025-04-23', 79.02, '07:45', 0),
(131, 'Goya', 'Chamartín', 'TENFE0073', '2025-05-01', 111.8, '15:30', 0),
(132, 'Elda-Petrer', 'Joaquín Sorolla', 'TENFE0042', '2025-06-01', 117.37, '13:00', 0),
(133, 'Santa Justa', 'Goya', 'TENFE0069', '2025-04-10', 54.04, '07:00', 0),
(134, 'El Pinillo', 'Basurto', 'TENFE0052', '2025-05-24', 38.17, '07:00', 0),
(135, 'Amézola', 'Miraflores', 'TENFE0026', '2025-04-07', 119.3, '22:30', 0),
(136, 'Espeluy', 'Albolote', 'TENFE0003', '2025-05-03', 85.48, '12:00', 0),
(137, 'Nuevos Ministerios', 'Alcolea', 'TENFE0021', '2025-05-22', 64.24, '14:15', 0),
(138, 'Xàtiva', 'Santa Justa', 'TENFE0038', '2025-07-05', 82.73, '08:15', 0),
(139, 'Arc de Triomf', 'El Higuerón', 'TENFE0020', '2025-05-21', 110.87, '14:45', 0),
(140, 'El Pinillo', 'Andaluces', 'TENFE0010', '2025-05-04', 146.29, '10:30', 0),
(141, 'Utebo', 'Villena', 'TENFE0021', '2025-04-24', 101.82, '09:45', 0),
(142, 'Los Prados', 'Terminal', 'TENFE0031', '2025-06-02', 63.77, '13:30', 0),
(143, 'Alcolea', 'El Pinillo', 'TENFE0025', '2025-06-23', 62.38, '10:15', 0),
(144, 'Sants', 'Principe Pío', 'TENFE0052', '2025-04-20', 31.43, '11:00', 0),
(145, 'Principe Pío', 'Sants', 'TENFE0034', '2025-06-30', 146.17, '15:00', 0),
(146, 'Zabalburu', 'Victoria Kent', 'TENFE0031', '2025-06-10', 94.62, '13:30', 0),
(147, 'Utebo', 'Aeropuerto', 'TENFE0059', '2025-06-26', 92.33, '18:30', 0),
(148, 'Utebo', 'Abando', 'TENFE0030', '2025-06-04', 110.79, '13:45', 0),
(149, 'Arc de Triomf', 'Fuente Nueva', 'TENFE0002', '2025-06-30', 52.83, '21:45', 0),
(150, 'Atocha', 'Elche', 'TENFE0048', '2025-05-20', 68.0, '13:45', 0),
(151, 'Xàtiva', 'Passeig de Gràcia', 'TENFE0063', '2025-06-23', 30.02, '06:00', 0),
(152, 'El Pinillo', 'Xàtiva', 'TENFE0058', '2025-06-25', 95.13, '16:00', 0),
(153, 'La Rinconada', 'Fuente Nueva', 'TENFE0045', '2025-06-06', 39.54, '07:30', 0),
(154, 'Chamartín', 'Basurto', 'TENFE0070', '2025-05-12', 93.21, '17:15', 0),
(155, 'Portillo', 'Fuente San Luis', 'TENFE0066', '2025-04-10', 26.4, '17:15', 0),
(156, 'Miraflores', 'Villena', 'TENFE0020', '2025-05-18', 50.84, '13:15', 0),
(157, 'Cabanyal', 'Santa Justa', 'TENFE0015', '2025-05-11', 107.33, '22:30', 0),
(158, 'Miraflores', 'Central', 'TENFE0045', '2025-04-17', 23.03, '08:45', 0),
(159, 'Alcolea', 'Chamartín', 'TENFE0067', '2025-06-04', 64.19, '22:00', 0),
(160, 'Santa Justa', 'Elche', 'TENFE0072', '2025-07-03', 127.6, '20:00', 0),
(161, 'Clot', 'Espeluy', 'TENFE0062', '2025-05-28', 44.18, '18:30', 0),
(162, 'Estació de França', 'Abando', 'TENFE0009', '2025-05-27', 53.68, '18:30', 0),
(163, 'Villarrubia', 'Nuevos Ministerios', 'TENFE0034', '2025-05-05', 123.21, '06:45', 0),
(164, 'Sol', 'Delicias', 'TENFE0037', '2025-06-23', 40.77, '17:00', 0),
(165, 'Chamartín', 'Los Prados', 'TENFE0038', '2025-05-11', 73.41, '19:00', 0),
(166, 'Villarrubia', 'Andaluces', 'TENFE0075', '2025-04-13', 134.99, '11:30', 0),
(167, 'Miraflores', 'Cabanyal', 'TENFE0058', '2025-05-25', 112.13, '17:15', 0),
(168, 'Basurto', 'Abando', 'TENFE0016', '2025-05-18', 143.02, '08:15', 0),
(169, 'Albolote', 'Fuente Nueva', 'TENFE0002', '2025-05-14', 48.45, '20:45', 0),
(170, 'Portillo', 'Albolote', 'TENFE0026', '2025-04-28', 35.42, '09:45', 0),
(171, 'Fuente San Luis', 'Joaquín Sorolla', 'TENFE0073', '2025-06-22', 96.69, '20:00', 0),
(172, 'Jaén', 'Sol', 'TENFE0074', '2025-04-12', 107.15, '16:30', 0),
(173, 'El Higuerón', 'Villena', 'TENFE0009', '2025-06-04', 40.14, '14:45', 0),
(174, 'Fuente San Luis', 'San Mamés', 'TENFE0041', '2025-05-22', 126.33, '21:00', 0),
(175, 'Alcolea', 'El Pinillo', 'TENFE0042', '2025-06-15', 49.73, '18:15', 0),
(176, 'Elda-Petrer', 'Xàtiva', 'TENFE0024', '2025-06-30', 102.96, '18:00', 0),
(177, 'Dos Hermanas', 'Goya', 'TENFE0068', '2025-06-17', 89.31, '15:30', 0),
(178, 'Clot', 'Aeropuerto', 'TENFE0069', '2025-06-24', 31.68, '14:15', 0),
(179, 'Sol', 'Armilla', 'TENFE0042', '2025-06-29', 101.59, '12:30', 0),
(180, 'Maracena', 'Andújar', 'TENFE0038', '2025-05-05', 149.47, '16:30', 0),
(181, 'Sants', 'La Rinconada', 'TENFE0064', '2025-06-12', 48.76, '09:00', 0),
(182, 'Basurto', 'Albolote', 'TENFE0010', '2025-05-06', 49.47, '21:30', 0),
(183, 'Abando', 'Portillo', 'TENFE0005', '2025-07-04', 73.41, '12:45', 0),
(184, 'Goya', 'Chamartín', 'TENFE0044', '2025-05-16', 25.31, '20:45', 0),
(185, 'Cabanyal', 'Central', 'TENFE0020', '2025-06-12', 89.07, '10:45', 0),
(186, 'San Gabriel', 'Nuevos Ministerios', 'TENFE0066', '2025-04-26', 57.14, '18:45', 0),
(187, 'Virgen del Rocío', 'Dos Hermanas', 'TENFE0058', '2025-06-07', 18.86, '20:45', 0),
(188, 'Fuente San Luis', 'Chamartín', 'TENFE0008', '2025-04-12', 41.37, '09:30', 0),
(189, 'Maracena', 'Goya', 'TENFE0015', '2025-05-20', 96.88, '10:45', 0),
(190, 'San Bernardo', 'San Mamés', 'TENFE0064', '2025-05-18', 17.38, '14:00', 0),
(191, 'San Gabriel', 'Victoria Kent', 'TENFE0028', '2025-05-20', 80.25, '13:45', 0),
(192, 'Victoria Kent', 'San Gabriel', 'TENFE0066', '2025-06-01', 24.74, '09:15', 0),
(193, 'Goya', 'Maracena', 'TENFE0024', '2025-06-05', 20.94, '15:30', 0),
(194, 'Jaén', 'Miraflores', 'TENFE0044', '2025-04-07', 92.88, '17:15', 0),
(195, 'El Pinillo', 'Passeig de Gràcia', 'TENFE0056', '2025-05-08', 39.8, '07:30', 0),
(196, 'Portillo', 'Zabalburu', 'TENFE0054', '2025-05-22', 123.2, '11:30', 0),
(197, 'Andújar', 'Elche', 'TENFE0034', '2025-04-17', 147.93, '21:00', 0),
(198, 'San Bernardo', 'Chamartín', 'TENFE0044', '2025-06-14', 32.81, '07:15', 0),
(199, 'Joaquín Sorolla', 'Sol', 'TENFE0027', '2025-05-11', 20.11, '17:30', 0),
(200, 'Santa Justa', 'San Gabriel', 'TENFE0036', '2025-06-13', 65.34, '22:45', 0),
(201, 'Nuevos Ministerios', 'Aeropuerto', 'TENFE0033', '2025-06-23', 86.35, '07:00', 0),
(202, 'Nord', 'San Mamés', 'TENFE0069', '2025-07-04', 127.73, '19:45', 0),
(203, 'Espeluy', 'Arc de Triomf', 'TENFE0062', '2025-05-08', 54.92, '19:15', 0),
(204, 'Alcolea', 'Nuevos Ministerios', 'TENFE0006', '2025-06-13', 84.09, '09:00', 0),
(205, 'Virgen del Rocío', 'Sants', 'TENFE0002', '2025-07-03', 48.34, '08:30', 0),
(206, 'Chamartín', 'Andújar', 'TENFE0001', '2025-05-07', 140.53, '17:30', 0),
(207, 'Goya', 'Portillo', 'TENFE0044', '2025-04-13', 144.41, '20:15', 0),
(208, 'Fuente San Luis', 'Nuevos Ministerios', 'TENFE0076', '2025-05-15', 135.83, '19:15', 0),
(209, 'San Mamés', 'Fuente Nueva', 'TENFE0039', '2025-04-30', 117.77, '18:45', 0),
(210, 'Virgen del Rocío', 'Utebo', 'TENFE0060', '2025-06-08', 88.35, '12:00', 0),
(211, 'Aeropuerto', 'Villena', 'TENFE0059', '2025-06-24', 78.53, '16:15', 0),
(212, 'Utebo', 'El Higuerón', 'TENFE0027', '2025-05-20', 113.01, '09:45', 0),
(213, 'Xàtiva', 'Andaluces', 'TENFE0043', '2025-05-21', 79.64, '15:00', 0),
(214, 'Abando', 'San Bernardo', 'TENFE0027', '2025-04-26', 40.14, '07:00', 0),
(215, 'Terminal', 'Nuevos Ministerios', 'TENFE0043', '2025-04-13', 59.41, '10:15', 0),
(216, 'Utebo', 'Los Prados', 'TENFE0034', '2025-04-22', 16.82, '08:15', 0),
(217, 'San Bernardo', 'Albolote', 'TENFE0054', '2025-05-15', 54.0, '21:30', 0),
(218, 'Campus Rabanales', 'La Rinconada', 'TENFE0048', '2025-04-23', 30.83, '16:00', 0),
(219, 'Virgen del Rocío', 'Villarrubia', 'TENFE0032', '2025-06-25', 79.3, '15:30', 0),
(220, 'María Zambrano', 'Villena', 'TENFE0022', '2025-05-02', 117.72, '21:15', 0),
(221, 'Goya', 'Fuente San Luis', 'TENFE0001', '2025-05-17', 107.6, '20:15', 0),
(222, 'Dos Hermanas', 'Passeig de Gràcia', 'TENFE0050', '2025-05-27', 26.82, '14:00', 0),
(223, 'Xàtiva', 'Clot', 'TENFE0031', '2025-05-13', 122.7, '10:30', 0),
(224, 'Sol', 'Elda-Petrer', 'TENFE0041', '2025-06-26', 108.55, '17:30', 0),
(225, 'San Gabriel', 'Armilla', 'TENFE0066', '2025-06-25', 111.37, '10:00', 0),
(226, 'Joaquín Sorolla', 'Basurto', 'TENFE0041', '2025-06-01', 58.0, '17:15', 0),
(227, 'Elche', 'Fuente San Luis', 'TENFE0075', '2025-05-22', 55.68, '22:45', 0),
(228, 'Chamartín', 'Jaén', 'TENFE0016', '2025-06-09', 91.95, '19:45', 0),
(229, 'Clot', 'Jaén', 'TENFE0025', '2025-06-24', 71.33, '22:00', 0),
(230, 'Arc de Triomf', 'Chamartín', 'TENFE0052', '2025-06-13', 50.92, '14:30', 0),
(231, 'Arc de Triomf', 'Dos Hermanas', 'TENFE0022', '2025-06-29', 100.88, '22:30', 0),
(232, 'Elche', 'Miraflores', 'TENFE0044', '2025-05-18', 139.98, '21:00', 0),
(233, 'San Gabriel', 'Sants', 'TENFE0022', '2025-05-13', 76.67, '19:30', 0),
(234, 'Sol', 'Alcolea', 'TENFE0065', '2025-05-02', 123.11, '19:00', 0),
(235, 'Terminal', 'Estació de França', 'TENFE0025', '2025-05-24', 109.09, '21:15', 0),
(236, 'Abando', 'Sol', 'TENFE0057', '2025-04-18', 83.89, '12:00', 0),
(237, 'Elche', 'Chamartín', 'TENFE0043', '2025-04-18', 104.14, '22:15', 0),
(238, 'Aeropuerto', 'San Mamés', 'TENFE0049', '2025-04-24', 49.45, '19:00', 0),
(239, 'Maracena', 'Dos Hermanas', 'TENFE0075', '2025-05-15', 52.14, '09:15', 0),
(240, 'Fuente Nueva', 'Villarrubia', 'TENFE0046', '2025-04-25', 43.74, '20:15', 0),
(241, 'Amézola', 'Fuente Nueva', 'TENFE0004', '2025-04-12', 71.07, '11:15', 0),
(242, 'Atocha', 'San Mamés', 'TENFE0018', '2025-06-11', 110.89, '08:45', 0),
(243, 'San Gabriel', 'Basurto', 'TENFE0019', '2025-05-23', 140.84, '06:15', 0),
(244, 'Arc de Triomf', 'Santa Justa', 'TENFE0004', '2025-05-29', 103.41, '12:15', 0),
(245, 'Santa Justa', 'El Pinillo', 'TENFE0049', '2025-04-18', 131.64, '22:45', 0),
(246, 'El Higuerón', 'Chamartín', 'TENFE0062', '2025-05-03', 48.79, '12:45', 0),
(247, 'Santa Justa', 'Armilla', 'TENFE0059', '2025-04-25', 100.25, '21:30', 0),
(248, 'Dos Hermanas', 'Passeig de Gràcia', 'TENFE0007', '2025-07-01', 54.82, '10:00', 0),
(249, 'Abando', 'Miraflores', 'TENFE0029', '2025-06-15', 70.38, '13:30', 0),
(250, 'Espeluy', 'Fuente San Luis', 'TENFE0023', '2025-06-12', 118.01, '14:45', 0),
(251, 'Nuevos Ministerios', 'Joaquín Sorolla', 'TENFE0054', '2025-06-30', 18.62, '09:15', 0),
(252, 'Goya', 'Espeluy', 'TENFE0027', '2025-06-08', 127.89, '13:30', 0),
(253, 'Elche', 'Portillo', 'TENFE0054', '2025-05-26', 64.77, '15:00', 0),
(254, 'Terminal', 'Passeig de Gràcia', 'TENFE0057', '2025-05-22', 97.44, '09:00', 0),
(255, 'Nuevos Ministerios', 'Sol', 'TENFE0020', '2025-04-24', 82.47, '18:30', 0),
(256, 'Nord', 'Estació de França', 'TENFE0074', '2025-04-29', 125.37, '11:15', 0),
(257, 'Andaluces', 'Passeig de Gràcia', 'TENFE0017', '2025-05-30', 120.34, '12:30', 0),
(258, 'Villarrubia', 'Atocha', 'TENFE0065', '2025-04-29', 87.78, '08:15', 0),
(259, 'Cabanyal', 'El Higuerón', 'TENFE0021', '2025-06-23', 108.14, '17:45', 0),
(260, 'Amézola', 'Victoria Kent', 'TENFE0001', '2025-06-04', 18.38, '18:00', 0),
(261, 'Portillo', 'Xàtiva', 'TENFE0053', '2025-06-07', 117.32, '07:30', 0),
(262, 'Arc de Triomf', 'Elche', 'TENFE0079', '2025-06-08', 61.42, '10:30', 0),
(263, 'Espeluy', 'Elche', 'TENFE0011', '2025-06-03', 81.98, '08:15', 0),
(264, 'Delicias', 'Atocha', 'TENFE0069', '2025-06-21', 78.31, '11:00', 0),
(265, 'Passeig de Gràcia', 'Andaluces', 'TENFE0046', '2025-04-26', 120.34, '18:45', 0),
(266, 'Los Prados', 'Terminal', 'TENFE0074', '2025-05-15', 39.65, '15:45', 0),
(267, 'Victoria Kent', 'Elda-Petrer', 'TENFE0012', '2025-04-30', 66.15, '06:45', 0),
(268, 'Arc de Triomf', 'Alcolea', 'TENFE0031', '2025-05-06', 96.64, '20:15', 0),
(269, 'Albolote', 'Joaquín Sorolla', 'TENFE0074', '2025-07-05', 107.85, '15:45', 0),
(270, 'Miraflores', 'Atocha', 'TENFE0055', '2025-06-09', 125.93, '17:00', 0),
(271, 'Sants', 'Passeig de Gràcia', 'TENFE0072', '2025-05-15', 106.52, '22:15', 0),
(272, 'Maracena', 'Utebo', 'TENFE0062', '2025-05-13', 41.57, '20:45', 0),
(273, 'Aeropuerto', 'Espeluy', 'TENFE0015', '2025-06-24', 30.99, '09:00', 0),
(274, 'Villena', 'Portillo', 'TENFE0027', '2025-06-29', 128.06, '16:00', 0),
(275, 'Los Prados', 'Joaquín Sorolla', 'TENFE0039', '2025-04-15', 27.11, '21:30', 0),
(276, 'Maracena', 'Campus Rabanales', 'TENFE0032', '2025-04-08', 149.18, '10:45', 0),
(277, 'Alcolea', 'Villarrubia', 'TENFE0022', '2025-04-26', 32.19, '13:00', 0),
(278, 'Principe Pío', 'Elda-Petrer', 'TENFE0059', '2025-05-17', 63.87, '11:45', 0),
(279, 'Xàtiva', 'Utebo', 'TENFE0007', '2025-05-25', 122.25, '12:15', 0),
(280, 'Principe Pío', 'María Zambrano', 'TENFE0022', '2025-06-09', 45.3, '14:30', 0),
(281, 'Central', 'Estació de França', 'TENFE0025', '2025-05-19', 46.5, '18:15', 0),
(282, 'Estació de França', 'Fuente Nueva', 'TENFE0069', '2025-05-02', 26.6, '07:15', 0),
(283, 'Fuente Nueva', 'Albolote', 'TENFE0023', '2025-04-22', 24.4, '19:15', 0),
(284, 'Clot', 'Utebo', 'TENFE0045', '2025-06-08', 84.77, '19:15', 0),
(285, 'San Bernardo', 'Campus Rabanales', 'TENFE0067', '2025-05-04', 121.46, '11:00', 0),
(286, 'Terminal', 'Elche', 'TENFE0021', '2025-06-11', 143.21, '14:30', 0),
(287, 'Alcolea', 'Joaquín Sorolla', 'TENFE0013', '2025-04-14', 45.31, '11:15', 0),
(288, 'Miraflores', 'Villarrubia', 'TENFE0005', '2025-05-05', 49.92, '13:00', 0),
(289, 'El Pinillo', 'Armilla', 'TENFE0073', '2025-05-24', 116.21, '16:00', 0),
(290, 'Victoria Kent', 'Los Prados', 'TENFE0052', '2025-06-15', 138.76, '15:45', 0),
(291, 'Miraflores', 'Andaluces', 'TENFE0050', '2025-05-03', 80.58, '12:45', 0),
(292, 'Xàtiva', 'Elche', 'TENFE0030', '2025-07-04', 35.44, '06:45', 0),
(293, 'El Higuerón', 'Fuente San Luis', 'TENFE0015', '2025-05-02', 142.35, '11:15', 0),
(294, 'Villena', 'Sol', 'TENFE0032', '2025-06-25', 123.45, '07:00', 0),
(295, 'Xàtiva', 'Cabanyal', 'TENFE0029', '2025-06-21', 49.04, '14:00', 0),
(296, 'Arc de Triomf', 'Virgen del Rocío', 'TENFE0022', '2025-05-03', 26.26, '09:00', 0),
(297, 'Sol', 'Fuente San Luis', 'TENFE0012', '2025-04-10', 80.94, '11:15', 0),
(298, 'Aeropuerto', 'Amézola', 'TENFE0047', '2025-04-28', 131.41, '09:00', 0),
(299, 'Jaén', 'Maracena', 'TENFE0065', '2025-04-14', 52.44, '13:00', 0),
(300, 'Passeig de Gràcia', 'Cabanyal', 'TENFE0025', '2025-05-14', 147.37, '06:00', 0);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `ADMINISTRADOR`
--
ALTER TABLE `ADMINISTRADOR`
  ADD PRIMARY KEY (`ID_ADMIN`);

--
-- Indices de la tabla `BILLETE`
--
ALTER TABLE `BILLETE`
  ADD PRIMARY KEY (`ID_BILLETE`,`ID_VIAJE`,`ID_USUARIO`),
  ADD KEY `ID_USUARIO` (`ID_USUARIO`),
  ADD KEY `ID_VIAJE` (`ID_VIAJE`);

--
-- Indices de la tabla `ESTACION`
--
ALTER TABLE `ESTACION`
  ADD PRIMARY KEY (`NOMBRE`);

--
-- Indices de la tabla `HISTORIAL`
--
ALTER TABLE `HISTORIAL`
  ADD PRIMARY KEY (`ID_HISTORIAL`,`ID_USUARIO`,`ID_BILLETE`),
  ADD KEY `ID_USUARIO` (`ID_USUARIO`),
  ADD KEY `ID_BILLETE` (`ID_BILLETE`);


--
-- Indices de la tabla `VIAJE`
--
ALTER TABLE `VIAJE`
  ADD PRIMARY KEY (`ID_VIAJE`,`ORIGEN`,`DESTINO`,`MATRICULA_TREN`),
  ADD CONSTRAINT `FK_VIAJE_ORIGEN` FOREIGN KEY (`ORIGEN`) REFERENCES `ESTACION` (`NOMBRE`),
  ADD CONSTRAINT `FK_VIAJE_DESTINO` FOREIGN KEY (`DESTINO`) REFERENCES `ESTACION` (`NOMBRE`),
  ADD CONSTRAINT `FK_MATRICULA_TREN` FOREIGN KEY (`MATRICULA_TREN`) REFERENCES `TREN` (`MATRICULA`);

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `BILLETE`
--
ALTER TABLE `BILLETE`
  ADD CONSTRAINT `BILLETE_ibfk_1` FOREIGN KEY (`ID_USUARIO`) REFERENCES `USUARIO` (`ID_USUARIO`),
  ADD CONSTRAINT `BILLETE_ibfk_2` FOREIGN KEY (`ID_VIAJE`) REFERENCES `VIAJE` (`ID_VIAJE`);

--
-- Filtros para la tabla `HISTORIAL`
--
ALTER TABLE `HISTORIAL`
  ADD CONSTRAINT `HISTORIAL_ibfk_1` FOREIGN KEY (`ID_USUARIO`) REFERENCES `USUARIO` (`ID_USUARIO`),
  ADD CONSTRAINT `HISTORIAL_ibfk_2` FOREIGN KEY (`ID_BILLETE`) REFERENCES `BILLETE` (`ID_BILLETE`);

--
-- Filtros para la tabla `VIAJE`
--
ALTER TABLE `VIAJE`
  ADD CONSTRAINT `VIAJE_ibfk_1` FOREIGN KEY (`ORIGEN`) REFERENCES `ESTACION` (`NOMBRE`),
  ADD CONSTRAINT `VIAJE_ibfk_2` FOREIGN KEY (`DESTINO`) REFERENCES `ESTACION` (`NOMBRE`),
  ADD CONSTRAINT `VIAJE_ibfk_3` FOREIGN KEY (`MATRICULA_TREN`) REFERENCES `TREN` (`MATRICULA`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
