-- phpMyAdmin SQL Dump
-- version 5.1.0
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 14, 2026 at 02:04 PM
-- Server version: 10.4.18-MariaDB
-- PHP Version: 8.0.3

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `crpms`
--

-- --------------------------------------------------------

--
-- Table structure for table `car`
--

CREATE TABLE `car` (
  `plateNumber` varchar(50) NOT NULL,
  `type` varchar(20) DEFAULT NULL,
  `model` varchar(20) DEFAULT NULL,
  `driver_phone` int(15) DEFAULT NULL,
  `manufactured_year` date DEFAULT NULL,
  `mechanic_name` varchar(30) DEFAULT NULL,
  `user_id` int(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `car`
--

INSERT INTO `car` (`plateNumber`, `type`, `model`, `driver_phone`, `manufactured_year`, `mechanic_name`, `user_id`) VALUES
('RW01R', 'toyota', 'corolla', 794954648, '2026-05-03', 'OIL change', 4),
('RW02R', 'BMW', 'BMW', 794954648, '2026-05-03', 'OIL change', 5),
('RW40R', 'toyota', 'corolla', 794954648, '2026-05-07', 'brake repair', NULL),
('RW50R', 'toyota', 'corolla', 794954648, '2026-05-07', 'brake repair', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `payment`
--

CREATE TABLE `payment` (
  `paymentNumber` int(50) NOT NULL,
  `amountPaid` float DEFAULT NULL,
  `paymentDate` date DEFAULT NULL,
  `recordNumber` int(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `payment`
--

INSERT INTO `payment` (`paymentNumber`, `amountPaid`, `paymentDate`, `recordNumber`) VALUES
(1, 20, '2026-05-13', 1),
(2, 20, '2026-05-13', 2),
(3, 40000, '2026-05-13', 3),
(4, 19998, '2026-05-13', 4),
(5, 40000, '2026-05-13', 5);

-- --------------------------------------------------------

--
-- Table structure for table `services`
--

CREATE TABLE `services` (
  `serviceCode` varchar(50) NOT NULL,
  `serviceName` varchar(20) DEFAULT NULL,
  `servicePrice` float DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `services`
--

INSERT INTO `services` (`serviceCode`, `serviceName`, `servicePrice`) VALUES
('001', 'Brake Repair and Ins', 20),
('002', 'Oil Change and Filte', 20),
('003', 'engine repair', 19998),
('004', 'Tire repair', 40000);

-- --------------------------------------------------------

--
-- Table structure for table `servicesrecord`
--

CREATE TABLE `servicesrecord` (
  `recordNumber` int(50) NOT NULL,
  `serviceDate` date DEFAULT NULL,
  `serviceCode` varchar(50) NOT NULL,
  `plateNumber` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `servicesrecord`
--

INSERT INTO `servicesrecord` (`recordNumber`, `serviceDate`, `serviceCode`, `plateNumber`) VALUES
(1, '2026-05-13', '002', 'RW01R'),
(2, '2026-05-13', '002', 'RW50R'),
(3, '2026-05-13', '004', 'RW40R'),
(4, '2026-05-13', '003', 'RW50R'),
(5, '2026-05-13', '004', 'RW40R'),
(6, '2026-05-13', '003', 'RW40R'),
(7, '2026-05-14', '001', 'RW40R');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `user_id` int(50) NOT NULL,
  `user_name` varchar(30) NOT NULL,
  `password` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`user_id`, `user_name`, `password`) VALUES
(4, 'seraphin', '$2b$10$gHqIX/WHqyF4KL4ZEC63.OxpjMzOjYkip58RWYmiiixCcPhDvArHm'),
(5, 'emme', '$2b$10$CRwuyN8uMIv.3RTdtAVno.hRUXJ/dqAv5xkfmp0wjbLENqCP.Hywa'),
(6, 'kenny', '$2b$10$joO1w7a70taIaFWHnMEhFOx3XG8rSCc07YPyZSMHm9VR8b.I791hq');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `car`
--
ALTER TABLE `car`
  ADD PRIMARY KEY (`plateNumber`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `payment`
--
ALTER TABLE `payment`
  ADD PRIMARY KEY (`paymentNumber`),
  ADD UNIQUE KEY `recordNumber` (`recordNumber`);

--
-- Indexes for table `services`
--
ALTER TABLE `services`
  ADD PRIMARY KEY (`serviceCode`);

--
-- Indexes for table `servicesrecord`
--
ALTER TABLE `servicesrecord`
  ADD PRIMARY KEY (`recordNumber`),
  ADD KEY `serviceCode` (`serviceCode`),
  ADD KEY `fk_plateNumber` (`plateNumber`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `payment`
--
ALTER TABLE `payment`
  MODIFY `paymentNumber` int(50) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `servicesrecord`
--
ALTER TABLE `servicesrecord`
  MODIFY `recordNumber` int(50) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(50) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `payment`
--
ALTER TABLE `payment`
  ADD CONSTRAINT `payment_ibfk_1` FOREIGN KEY (`recordNumber`) REFERENCES `servicesrecord` (`recordNumber`);

--
-- Constraints for table `servicesrecord`
--
ALTER TABLE `servicesrecord`
  ADD CONSTRAINT `fk_plateNumber` FOREIGN KEY (`plateNumber`) REFERENCES `car` (`plateNumber`),
  ADD CONSTRAINT `servicesrecord_ibfk_1` FOREIGN KEY (`serviceCode`) REFERENCES `services` (`serviceCode`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
