-- phpMyAdmin SQL Dump
-- version 5.1.1deb5ubuntu1
-- https://www.phpmyadmin.net/
--
-- Servidor: localhost:3306
-- Tiempo de generación: 17-03-2025 a las 10:05:21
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
  `ID_ADMIN` int(11) NOT NULL,
  `DNI` varchar(20) NOT NULL,
  `EMAIL` varchar(100) NOT NULL,
  `NOMBRE` varchar(50) NOT NULL,
  `APELLIDOS` varchar(100) NOT NULL,
  `FECHA_NACIMIENTO` date DEFAULT NULL,
  `PAIS` int(50) DEFAULT NULL,
  `CODIGO_POSTAL` varchar(10) DEFAULT NULL,
  `TELEFONO` varchar(20) NOT NULL,
  `CONTRASEÑA` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `BILLETE`
--

CREATE TABLE `BILLETE` (
  `ID_BILLETE` int(11) NOT NULL,
  `ID_VIAJE` int(11) NOT NULL,
  `ID_USUARIO` int(11) NOT NULL,
  `ASIENTO` int(3) NOT NULL,
  `VAGON` int(2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `ESTACIONES`
--

CREATE TABLE `ESTACION` (
  `ID_ESTACION` int(11) NOT NULL,
  `NOMBRE` varchar(100) NOT NULL,
  `CIUDAD` varchar(50) NOT NULL,
  `CODIGO_POSTAL` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `HISTORIAL`
--

CREATE TABLE `HISTORIAL` (
  `ID_HISTORIAL` int(11) NOT NULL,
  `ID_USUARIO` int(11) NOT NULL,
  `ID_BILLETE` int(11) NOT NULL,
  `ESTADO` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `TREN`
--

CREATE TABLE `TREN` (
  `MATRICULA` varchar(20) NOT NULL,
  `VAGON` int(11) NOT NULL,
  `ASIENTO` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `USUARIO`
--

CREATE TABLE `USUARIO` (
  `ID_USUARIO` int(11) NOT NULL,
  `DNI` varchar(20) NOT NULL,
  `EMAIL` varchar(100) NOT NULL,
  `CONTRASEÑA` varchar(255) NOT NULL,
  `TELEFONO` varchar(20) NOT NULL,
  `NOMBRE` varchar(50) NOT NULL,
  `APELLIDOS` varchar(100) NOT NULL,
  `FECHA_NACIMINETO` date DEFAULT NULL,
  `PAIS` varchar(50) DEFAULT NULL,
  `CODIGO_POSTAL` varchar(10) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `VIAJE`
--

CREATE TABLE `VIAJE` (
  `ID_VIAJE` int(11) NOT NULL,
  `ORIGEN` int(11) NOT NULL,
  `DESTINO` int(11) NOT NULL,
  `MATRICULA_TREN` varchar(20) NOT NULL,
  `FECHA` date NOT NULL,
  `PRECIO` float NOT NULL,
  `HORA` varchar(5) NOT NULL,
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
  ADD PRIMARY KEY (`ID_BILLETE`,`ID_VIAJE`,`ID_USUARIO`),
  ADD KEY `ID_USUARIO` (`ID_USUARIO`),
  ADD KEY `ID_VIAJE` (`ID_VIAJE`);

--
-- Indices de la tabla `ESTACIONES`
--
ALTER TABLE `ESTACION`
  ADD PRIMARY KEY (`ID_ESTACION`);

--
-- Indices de la tabla `HISTORIAL`
--
ALTER TABLE `HISTORIAL`
  ADD PRIMARY KEY (`ID_HISTORIAL`,`ID_USUARIO`,`ID_BILLETE`),
  ADD KEY `ID_USUARIO` (`ID_USUARIO`),
  ADD KEY `ID_BILLETE` (`ID_BILLETE`);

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
  ADD PRIMARY KEY (`ID_VIAJE`,`ORIGEN`,`DESTINO`,`MATRICULA_TREN`),
  ADD KEY `ORIGEN` (`ORIGEN`),
  ADD KEY `DESTINO` (`DESTINO`),
  ADD KEY `MATRICULA_TREN` (`MATRICULA_TREN`);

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
  ADD CONSTRAINT `VIAJE_ibfk_1` FOREIGN KEY (`ORIGEN`) REFERENCES `ESTACION` (`ID_ESTACION`),
  ADD CONSTRAINT `VIAJE_ibfk_2` FOREIGN KEY (`DESTINO`) REFERENCES `ESTACION` (`ID_ESTACION`),
  ADD CONSTRAINT `VIAJE_ibfk_3` FOREIGN KEY (`MATRICULA_TREN`) REFERENCES `TREN` (`MATRICULA`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
