-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Mar 01, 2026 at 10:35 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `vehicle_rental`
--

-- --------------------------------------------------------

--
-- Table structure for table `bookings`
--

CREATE TABLE `bookings` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `vehicle_id` int(11) DEFAULT NULL,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `status` varchar(50) DEFAULT 'Confirmed',
  `total_price` decimal(10,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `bookings`
--

INSERT INTO `bookings` (`id`, `user_id`, `vehicle_id`, `start_date`, `end_date`, `status`, `total_price`) VALUES
(16, 3, 1, '2026-03-10', '2026-03-17', 'Confirmed', 315.00),
(17, 3, 3, '2026-03-15', '2026-03-17', 'Confirmed', 170.00);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `first_name` varchar(50) NOT NULL,
  `last_name` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `mobile` varchar(10) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `first_name`, `last_name`, `email`, `mobile`, `username`, `password`) VALUES
(1, 'Akash', 'K', 'akashkinjawadekar7@gmail.com', '8310897720', 'akash30', 'akash30'),
(2, 'Rohit', 'A', 'rohitaa@gmail.com', '7678978654', 'rohit45', 'rohit45'),
(3, 'User ', 'A', 'user123@email.com', '7896786543', 'user123', 'user123');

-- --------------------------------------------------------

--
-- Table structure for table `vehicles`
--

CREATE TABLE `vehicles` (
  `id` int(11) NOT NULL,
  `make` varchar(50) NOT NULL,
  `model` varchar(50) NOT NULL,
  `year` int(11) NOT NULL,
  `price_per_day` decimal(10,2) NOT NULL,
  `status` enum('Available','Rented') DEFAULT 'Available'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `vehicles`
--

INSERT INTO `vehicles` (`id`, `make`, `model`, `year`, `price_per_day`, `status`) VALUES
(1, 'Toyota', 'Camry', 2023, 45.00, 'Rented'),
(2, 'Honda', 'Civic', 2022, 40.00, 'Available'),
(3, 'Ford', 'Mustang', 2023, 85.00, 'Rented'),
(4, 'Tesla', 'Model 3', 2024, 95.00, 'Available'),
(5, 'Chevrolet', 'Tahoe', 2022, 70.00, 'Available'),
(6, 'Honda', 'Civic', 2023, 40.00, 'Available'),
(7, 'Honda', 'Civic', 2023, 40.00, 'Available'),
(8, 'Honda', 'Civic', 2023, 40.00, 'Available'),
(9, 'Honda', 'Civic', 2023, 40.00, 'Available'),
(10, 'Honda', 'Civic', 2023, 40.00, 'Available'),
(11, 'Toyota', 'Camry', 2024, 50.00, 'Available'),
(12, 'Toyota', 'Camry', 2024, 50.00, 'Available'),
(13, 'Toyota', 'Camry', 2024, 50.00, 'Available'),
(14, 'Toyota', 'Camry', 2024, 50.00, 'Available'),
(15, 'Ford', 'Explorer', 2023, 80.00, 'Available'),
(16, 'Ford', 'Explorer', 2023, 80.00, 'Available'),
(17, 'Ford', 'Explorer', 2023, 80.00, 'Available'),
(18, 'Tesla', 'Model 3', 2024, 95.00, 'Available'),
(19, 'Tesla', 'Model 3', 2024, 95.00, 'Available'),
(20, 'Tesla', 'Model 3', 2024, 95.00, 'Available'),
(21, 'Hyundai', 'Creta', 2023, 55.00, 'Available'),
(22, 'Hyundai', 'Creta', 2023, 55.00, 'Available'),
(23, 'Mahindra', 'Thar', 2024, 75.00, 'Available'),
(24, 'Honda', 'City', 2022, 45.00, 'Available'),
(25, 'Honda', 'City', 2022, 45.00, 'Available'),
(26, 'Royal Enfield', 'Classic 350', 2023, 20.00, 'Available'),
(27, 'Royal Enfield', 'Classic 350', 2023, 20.00, 'Available'),
(28, 'Royal Enfield', 'Hunter 350', 2024, 18.00, 'Available'),
(29, 'Kawasaki', 'Ninja 300', 2023, 40.00, 'Available'),
(30, 'Yamaha', 'R15 V4', 2023, 25.00, 'Available'),
(31, 'Yamaha', 'R15 V4', 2023, 25.00, 'Available');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `bookings`
--
ALTER TABLE `bookings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `vehicle_id` (`vehicle_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD UNIQUE KEY `username` (`username`);

--
-- Indexes for table `vehicles`
--
ALTER TABLE `vehicles`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `bookings`
--
ALTER TABLE `bookings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `vehicles`
--
ALTER TABLE `vehicles`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `bookings`
--
ALTER TABLE `bookings`
  ADD CONSTRAINT `bookings_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `bookings_ibfk_2` FOREIGN KEY (`vehicle_id`) REFERENCES `vehicles` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
