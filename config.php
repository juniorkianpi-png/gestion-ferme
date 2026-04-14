<?php
// Configuration de la base de données

// Paramètres de connexion MySQL
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'ferme_poulets');
define('DB_PORT', 3306);

// Créer la connexion
$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME, DB_PORT);

// Vérifier la connexion
if ($conn->connect_error) {
    die(json_encode(['success' => false, 'message' => 'Erreur de connexion: ' . $conn->connect_error]));
}

// Définir le charset
$conn->set_charset("utf8");

?>
