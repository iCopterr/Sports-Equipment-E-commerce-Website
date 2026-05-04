CREATE DATABASE  IF NOT EXISTS `chomthip_sport` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `chomthip_sport`;
-- MySQL dump 10.13  Distrib 8.0.40, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: chomthip_sport
-- ------------------------------------------------------
-- Server version	9.1.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `admin_info`
--

DROP TABLE IF EXISTS `admin_info`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admin_info` (
  `info_id` int NOT NULL AUTO_INCREMENT,
  `admin_id` int NOT NULL,
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) NOT NULL,
  `age` int DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`info_id`),
  UNIQUE KEY `admin_id` (`admin_id`),
  UNIQUE KEY `email` (`email`),
  CONSTRAINT `admin_info_ibfk_1` FOREIGN KEY (`admin_id`) REFERENCES `admin_logins` (`admin_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admin_info`
--

LOCK TABLES `admin_info` WRITE;
/*!40000 ALTER TABLE `admin_info` DISABLE KEYS */;
INSERT INTO `admin_info` VALUES (1,1,'admin','example',20,'admin@example.com');
/*!40000 ALTER TABLE `admin_info` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `admin_logins`
--

DROP TABLE IF EXISTS `admin_logins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admin_logins` (
  `admin_id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(50) DEFAULT 'admin',
  PRIMARY KEY (`admin_id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admin_logins`
--

LOCK TABLES `admin_logins` WRITE;
/*!40000 ALTER TABLE `admin_logins` DISABLE KEYS */;
INSERT INTO `admin_logins` VALUES (1,'admin','123','admin'),(2,'testadmin','testpass','admin');
/*!40000 ALTER TABLE `admin_logins` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) DEFAULT NULL,
  `description` text,
  `price` decimal(10,2) DEFAULT NULL,
  `image1_url` varchar(255) DEFAULT NULL,
  `image2_url` varchar(255) DEFAULT NULL,
  `image3_url` varchar(255) DEFAULT NULL,
  `brand` varchar(255) DEFAULT NULL,
  `type` varchar(255) DEFAULT NULL,
  `category` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=61 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (1,'Liverpool Jersey','Liverpool Jersey 2025',5000.00,'/uploads/1745923043079.jpg','/uploads/1745923043108.jpg','/uploads/1745923216640.png','nike','football jersey','sport'),(2,'ADIDAS Adizero','ADIDAS Adizero',950.00,'/uploads/1745925533438.jpg','/uploads/1745925533439.jpg','/uploads/1745925533439.jpg','adidas','jersey','men'),(3,'Spurs Jersey','Spurs Jersey',150.00,'/uploads/1745927643120.jpg','/uploads/1745927643120.jpg','/uploads/1745927643120.jpg','nike','football jersey','sport'),(4,'ADIDAS House of Tiro Nations Pack','ADIDAS House of Tiro Nations Pack',1000.00,'/uploads/1745925754831.jpg','/uploads/1745925754853.jpg','/uploads/1745925754854.jpg','adidas','shorts','men'),(5,'ADIDAS Women\'s Mercedes - AMG Petronas Formula One Team Driver Jersey','ADIDAS Women\'s Mercedes - AMG Petronas Formula One Team Driver Jersey',3000.00,'/uploads/1745926243023.jpg','/uploads/1745926243024.jpg','/uploads/1745926243024.jpg','adidas','jersey','women'),(6,'Barcelona Jersey','Barcelona Jersey',4450.00,'/uploads/1745927263645.jpg','/uploads/1745927263645.jpg','/uploads/1745927263647.jpg','nike','football jersey','sport'),(7,'Realmadrid Jersey','Realmadrid Jersey',6000.00,'/uploads/1745927612533.jpg','/uploads/1745927612533.jpg','/uploads/1745927612533.jpg','adidas','football jersey','sport'),(8,'NIKE Los Angeles Lakers Icon Edition 202223 Men’s Basketball Tank','NIKE Los Angeles Lakers Icon Edition 202223 Men’s Basketball Tank',7600.00,'/uploads/1745926646804.jpg','/uploads/1745926646804.jpg','/uploads/1745926646805.jpg','nike','basketball shirt','sport'),(9,'NIKE Alphafly 3 Premium','NIKE Alphafly 3 Premium',6500.00,'/uploads/1745925465080.jpg','/uploads/1745925465080.jpg','/uploads/1745925465082.jpg','nike','shoes','men'),(10,'FILA SHP230205G Girls Casual Shorts','FILA SHP230205G Girls Casual Shorts',999.00,'/uploads/1745926437338.jpg','/uploads/1745926437339.jpg','/uploads/1745926437339.jpg','else','shorts','kid'),(11,'NIKE Vaporfly 3 Eliud Kipchoge','NIKE Vaporfly 3 Eliud Kipchoge',7000.00,'/uploads/1745925639480.jpg','/uploads/1745925639481.jpg','/uploads/1745925639481.jpg','nike','shoes','men'),(12,'NIKE Winflo 10','NIKE Winflo 10',3890.00,'/uploads/1745925710796.jpg','/uploads/1745925665927.jpg','/uploads/1745925665928.jpg','nike','shoes','men'),(13,'ADIDAS Own The Run 3-Stripes 2-in-1','ADIDAS Own The Run 3-Stripes 2-in-1',2500.00,'/uploads/1745925856433.jpg','/uploads/1745925876396.jpg','/uploads/1745925856434.jpg','adidas','shorts','men'),(14,'ADIDAS Train Essentials Woven','ADIDAS Train Essentials Woven',800.00,'/uploads/1745925925590.jpg','/uploads/1745925925591.jpg','/uploads/1745925925591.jpg','adidas','shorts','men'),(15,'ADIDAS Boost Short Sleeve Graphic','ADIDAS Boost Short Sleeve Graphic',1800.00,'/uploads/1745926009498.jpg','/uploads/1745926009498.jpg','/uploads/1745926009521.jpg','adidas','jersey','men'),(16,'ADIDAS Train Essentials','ADIDAS Train Essentials',3500.00,'/uploads/1745926043040.jpg','/uploads/1745926043041.jpg','/uploads/1745926043041.jpg','adidas','jersey','men'),(17,'ADIDAS Cushioned Sportswear Low-Cut','ADIDAS Cushioned Sportswear Low-Cut',500.00,'/uploads/1745926190425.jpg','/uploads/1745926190425.jpg','/uploads/1745926190446.jpg','adidas','accessories','men'),(18,'NEW BALANCE 574','NEW BALANCE 574',4500.00,'/uploads/1745926272768.jpg','/uploads/1745926272768.jpg','/uploads/1745926272790.jpg','else','shoes','women'),(19,'FILA Heritage Women\'s Casual Shorts','FILA Heritage Women\'s Casual Shorts',900.00,'/uploads/1745926298056.jpg','/uploads/1745926298057.jpg','/uploads/1745926298057.jpg','else','shorts','women'),(20,'FILA Play Boys T-Shirt','FILA Play Boys T-Shirt',1600.00,'/uploads/1745926402516.jpg','/uploads/1745926402517.jpg','/uploads/1745926402537.jpg','else','jersey','kid'),(21,'ADIDAS Performance Climacool Unisex Knee Support','ADIDAS Performance Climacool Unisex Knee Support',3000.00,'/uploads/1745926476253.jpg','/uploads/1745926476255.jpg','/uploads/1745926476257.jpg','adidas','accessories','kid'),(22,'ADIDAS Predator League Fold-Over Tongue FG Kids Football Shoes','ADIDAS Predator League Fold-Over Tongue FG Kids Football Shoes',5600.00,'/uploads/1745926541510.jpg','/uploads/1745926541510.jpg','/uploads/1745926541511.jpg','adidas','football shoes','sport'),(23,'NIKE Mercurial Superfly 10 Academy MG Men\'s Football Shoes','NIKE Mercurial Superfly 10 Academy MG Men\'s Football Shoes',6500.00,'/uploads/1745926568377.jpg','/uploads/1745926568378.jpg','/uploads/1745926568378.jpg','nike','football shoes','sport'),(24,'NIKE G.T. Cut Academy EP Men\'s Basketball Shoes','NIKE G.T. Cut Academy EP Men\'s Basketball Shoes',4500.00,'/uploads/1745926605593.jpg','/uploads/1745926605594.jpg','/uploads/1745926605594.jpg','nike','basketball shoes','sport'),(25,'NIKE Essential Long Sleeve Hydroguard Women\'s Swim Shirt','NIKE Essential Long Sleeve Hydroguard Women\'s Swim Shirt',2100.00,'/uploads/1745926694621.jpg','/uploads/1745926694621.jpg','/uploads/1745926694621.jpg','nike','swimsuit','sport'),(26,'Arsenal Jersey','Arsenal Jersey',3000.00,'/uploads/1745927229721.jpg','/uploads/1745927229722.jpg','/uploads/1745927229723.jpg','adidas','football jersey','sport'),(27,'Bayern Jersey','Bayern Jersey',4000.00,'/uploads/1745927312403.png','/uploads/1745927312415.png','/uploads/1745927312429.png','adidas','football jersey','sport'),(28,'Chelsea Jersey','Chelsea Jersey',1100.00,'/uploads/1745927343681.png','/uploads/1745927343683.jpg','/uploads/1745927343686.jpg','nike','football jersey','sport'),(29,'Dortmund Jersey','Dortmund Jersey',2500.00,'/uploads/1745927468812.jpg','/uploads/1745927468814.jpg','/uploads/1745927468816.jpg','puma','football jersey','sport'),(30,'Mancity Jersey','Mancity Jersey',5000.00,'/uploads/1745927507755.jpg','/uploads/1745927507755.jpg','/uploads/1745927507755.jpg','puma','football jersey','sport'),(31,'Man united Jersey','Man united Jersey',3000.00,'/uploads/1745927545232.jpg','/uploads/1745927575435.jpg','/uploads/1745927575435.jpg','adidas','football jersey','sport');
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `team_member`
--

DROP TABLE IF EXISTS `team_member`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `team_member` (
  `studentID` int NOT NULL,
  `first_name` varchar(100) DEFAULT NULL,
  `last_name` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`studentID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `team_member`
--

LOCK TABLES `team_member` WRITE;
/*!40000 ALTER TABLE `team_member` DISABLE KEYS */;
/*!40000 ALTER TABLE `team_member` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping events for database 'chomthip_sport'
--

--
-- Dumping routines for database 'chomthip_sport'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-04-29 19:01:36
