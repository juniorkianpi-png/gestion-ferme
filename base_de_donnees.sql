-- Script de création de la base de données pour la gestion de ferme de poulets

CREATE DATABASE IF NOT EXISTS ferme_poulets;
USE ferme_poulets;

-- Table Ferme
CREATE TABLE IF NOT EXISTS ferme (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(100) NOT NULL,
    localisation VARCHAR(150),
    capacite INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table Fermier
CREATE TABLE IF NOT EXISTS fermier (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    telephone VARCHAR(20),
    dateEmbauche DATE,
    ferme_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ferme_id) REFERENCES ferme(id)
);

-- Table Vétérinaire
CREATE TABLE IF NOT EXISTS veterinaire (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(100) NOT NULL,
    specialite VARCHAR(100),
    telephone VARCHAR(20),
    email VARCHAR(100),
    ferme_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ferme_id) REFERENCES ferme(id)
);

-- Table Vendeur
CREATE TABLE IF NOT EXISTS vendeur (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(100) NOT NULL,
    telephone VARCHAR(20),
    email VARCHAR(100),
    commission DECIMAL(5, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table Client
CREATE TABLE IF NOT EXISTS client (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(100) NOT NULL,
    adresse VARCHAR(150),
    telephone VARCHAR(20),
    email VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table Bâtiment
CREATE TABLE IF NOT EXISTS batiment (
    id INT PRIMARY KEY AUTO_INCREMENT,
    type VARCHAR(100) NOT NULL,
    capacite INT,
    etat VARCHAR(50),
    ferme_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ferme_id) REFERENCES ferme(id)
);

-- Table Bande
CREATE TABLE IF NOT EXISTS bande (
    id INT PRIMARY KEY AUTO_INCREMENT,
    dateArrivee DATE NOT NULL,
    quantite INT,
    race VARCHAR(100),
    sante VARCHAR(50),
    batiment_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (batiment_id) REFERENCES batiment(id)
);

-- Table Équipement
CREATE TABLE IF NOT EXISTS equipement (
    id INT PRIMARY KEY AUTO_INCREMENT,
    type VARCHAR(100) NOT NULL,
    dateAchat DATE,
    etat VARCHAR(50),
    ferme_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ferme_id) REFERENCES ferme(id)
);

-- Table Fournisseur
CREATE TABLE IF NOT EXISTS fournisseur (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(100) NOT NULL,
    adresse VARCHAR(150),
    telephone VARCHAR(20),
    email VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table Aliment
CREATE TABLE IF NOT EXISTS aliment (
    id INT PRIMARY KEY AUTO_INCREMENT,
    type VARCHAR(100) NOT NULL,
    quantite INT,
    prix DECIMAL(10, 2),
    fournisseur_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (fournisseur_id) REFERENCES fournisseur(id)
);

-- Table Magasin
CREATE TABLE IF NOT EXISTS magasin (
    id INT PRIMARY KEY AUTO_INCREMENT,
    localisation VARCHAR(150),
    capacite INT,
    stock INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table Commande
CREATE TABLE IF NOT EXISTS commande (
    id INT PRIMARY KEY AUTO_INCREMENT,
    dateCommande DATE NOT NULL,
    quantite INT,
    prix DECIMAL(10, 2),
    statut VARCHAR(50),
    client_id INT,
    vendeur_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES client(id),
    FOREIGN KEY (vendeur_id) REFERENCES vendeur(id)
);

-- Table Prophylaxie
CREATE TABLE IF NOT EXISTS prophylaxie (
    id INT PRIMARY KEY AUTO_INCREMENT,
    type VARCHAR(100) NOT NULL,
    dateApplication DATE,
    bande_id INT,
    veterinaire_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (bande_id) REFERENCES bande(id),
    FOREIGN KEY (veterinaire_id) REFERENCES veterinaire(id)
);

-- Insérer quelques données d'exemple
INSERT INTO ferme (nom, localisation, capacite) VALUES
('Ferme Principale', 'Région Nord', 5000),
('Ferme Secondaire', 'Région Sud', 3000);

INSERT INTO fermier (nom, email, telephone, dateEmbauche, ferme_id) VALUES
('Ahmed Saidi', 'ahmed@ferme.com', '0123456789', '2023-01-15', 1),
('Fatima Dubois', 'fatima@ferme.com', '0987654321', '2023-06-20', 1);
