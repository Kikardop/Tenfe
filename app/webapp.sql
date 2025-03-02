-- phpMyAdmin SQL Dump
-- version 5.1.1deb5ubuntu1
-- https://www.phpmyadmin.net/
--
-- Servidor: localhost:3306
-- Tiempo de generación: 01-03-2025 a las 15:46:51
-- Versión del servidor: 10.6.18-MariaDB-0ubuntu0.22.04.1
-- Versión de PHP: 8.1.2-1ubuntu2.20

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
  `DNI` varchar(20) NOT NULL,
  `ID_ADMIN` int(11) NOT NULL,
  `EMAIL` varchar(100) NOT NULL,
  `CONTRASEÑA` varchar(255) NOT NULL,
  `TELEFONO` varchar(20) NOT NULL,
  `NOMBRE` varchar(50) NOT NULL,
  `APELLIDOS` varchar(100) NOT NULL,
  `FECHA_NACIMINETO` date NOT NULL,
  `PAIS` varchar(50) NOT NULL,
  `CODIGO_POSTAL` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `BILLETE`
--

CREATE TABLE `BILLETE` (
  `ID_BILLETE` int(11) NOT NULL,
  `ID_RESERVA` int(11) NOT NULL,
  `NOMBRE` varchar(50) NOT NULL,
  `APELLIDOS` varchar(100) NOT NULL,
  `VAGON` int(11) NOT NULL,
  `ASIENTO` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `ESTACIONES`
--

CREATE TABLE `ESTACIONES` (
  `ID_ESTACION` int(11) NOT NULL,
  `NOMBRE` varchar(100) NOT NULL,
  `CIUDAD` varchar(50) NOT NULL,
  `CODIGO_POSTAL` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `HISTORIAL_VIAJES`
--

CREATE TABLE `HISTORIAL_VIAJES` (
  `ID_HISTORIAL` int(11) NOT NULL,
  `ID_USUARIO` int(11) NOT NULL,
  `ID_RESERVA` int(11) NOT NULL,
  `FECHA_REALIZADA` date NOT NULL,
  `ESTADO` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `RESERVAS`
--

CREATE TABLE `RESERVAS` (
  `ID_RESERVA` int(11) NOT NULL,
  `ID_USUARIO` int(11) NOT NULL,
  `ID_VIAJE` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `TREN`
--

CREATE TABLE `TREN` (
  `MATRICULA` varchar(20) NOT NULL,
  `VAGONES` int(11) NOT NULL,
  `ASIENTOS` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `USUARIO`
--

CREATE TABLE `USUARIO` (
  `DNI` varchar(20) NOT NULL,
  `ID_USUARIO` int(11) NOT NULL,
  `EMAIL` varchar(100) NOT NULL,
  `CONTRASEÑA` varchar(255) NOT NULL,
  `TELEFONO` varchar(20) NOT NULL,
  `NOMBRE` varchar(50) NOT NULL,
  `APELLIDOS` varchar(100) NOT NULL,
  `FECHA_NACIMINETO` date NOT NULL,
  `PAIS` varchar(50) NOT NULL,
  `CODIGO_POSTAL` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `VIAJE`
--

CREATE TABLE `VIAJE` (
  `ID_VIAJE` int(11) NOT NULL,
  `ORIGEN` int(11) NOT NULL,
  `DESTINO` int(11) NOT NULL,
  `HORA` varchar(5) NOT NULL,
  `FECHA` date NOT NULL,
  `PRECIO` float(10,2) NOT NULL,
  `MATRICULA_TREN` varchar(20) NOT NULL,
  `RETRASO` tinyint(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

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
  ADD PRIMARY KEY (`ID_BILLETE`),
  ADD KEY `ID_RESERVA` (`ID_RESERVA`),
  ADD KEY `ID_RESERVA_2` (`ID_RESERVA`);

--
-- Indices de la tabla `ESTACIONES`
--
ALTER TABLE `ESTACIONES`
  ADD PRIMARY KEY (`ID_ESTACION`);

--
-- Indices de la tabla `HISTORIAL_VIAJES`
--
ALTER TABLE `HISTORIAL_VIAJES`
  ADD PRIMARY KEY (`ID_HISTORIAL`,`ID_USUARIO`,`ID_RESERVA`),
  ADD KEY `ID_USUARIO` (`ID_USUARIO`),
  ADD KEY `ID_RESERVA` (`ID_RESERVA`);

--
-- Indices de la tabla `RESERVAS`
--
ALTER TABLE `RESERVAS`
  ADD PRIMARY KEY (`ID_RESERVA`,`ID_USUARIO`,`ID_VIAJE`),
  ADD KEY `ID_USUARIO` (`ID_USUARIO`),
  ADD KEY `ID_VIAJE` (`ID_VIAJE`);

--
-- Indices de la tabla `TREN`
--
ALTER TABLE `TREN`
  ADD PRIMARY KEY (`MATRICULA`);

--
-- Indices de la tabla `USUARIO`
--
ALTER TABLE `USUARIO`
  ADD PRIMARY KEY (`ID_USUARIO`);

--
-- Indices de la tabla `VIAJE`
--
ALTER TABLE `VIAJE`
  ADD PRIMARY KEY (`ID_VIAJE`,`ORIGEN`,`DESTINO`),
  ADD KEY `DESTINO` (`DESTINO`),
  ADD KEY `MATRICULA_TREN` (`MATRICULA_TREN`),
  ADD KEY `VIAJE_ibfk_1` (`ORIGEN`);

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `BILLETE`
--
ALTER TABLE `BILLETE`
  ADD CONSTRAINT `BILLETE_ibfk_1` FOREIGN KEY (`ID_RESERVA`) REFERENCES `RESERVAS` (`ID_RESERVA`);

--
-- Filtros para la tabla `HISTORIAL_VIAJES`
--
ALTER TABLE `HISTORIAL_VIAJES`
  ADD CONSTRAINT `HISTORIAL_VIAJES_ibfk_1` FOREIGN KEY (`ID_USUARIO`) REFERENCES `USUARIO` (`ID_USUARIO`) ON DELETE CASCADE,
  ADD CONSTRAINT `HISTORIAL_VIAJES_ibfk_2` FOREIGN KEY (`ID_RESERVA`) REFERENCES `RESERVAS` (`ID_RESERVA`);

--
-- Filtros para la tabla `RESERVAS`
--
ALTER TABLE `RESERVAS`
  ADD CONSTRAINT `RESERVAS_ibfk_1` FOREIGN KEY (`ID_USUARIO`) REFERENCES `USUARIO` (`ID_USUARIO`) ON DELETE CASCADE,
  ADD CONSTRAINT `RESERVAS_ibfk_2` FOREIGN KEY (`ID_VIAJE`) REFERENCES `VIAJE` (`ID_VIAJE`);

--
-- Filtros para la tabla `VIAJE`
--
ALTER TABLE `VIAJE`
  ADD CONSTRAINT `VIAJE_ibfk_1` FOREIGN KEY (`ORIGEN`) REFERENCES `ESTACIONES` (`ID_ESTACION`) ON DELETE CASCADE,
  ADD CONSTRAINT `VIAJE_ibfk_2` FOREIGN KEY (`DESTINO`) REFERENCES `ESTACIONES` (`ID_ESTACION`) ON DELETE CASCADE,
  ADD CONSTRAINT `VIAJE_ibfk_3` FOREIGN KEY (`MATRICULA_TREN`) REFERENCES `TREN` (`MATRICULA`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
