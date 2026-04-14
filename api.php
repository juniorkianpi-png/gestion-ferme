<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type');

require_once 'config.php';

// Récupérer l'action et la table
$action = $_GET['action'] ?? $_POST['action'] ?? '';
$table = $_GET['table'] ?? $_POST['table'] ?? '';

// Validation simple
if (empty($action) || empty($table)) {
    die(json_encode(['success' => false, 'message' => 'Action ou table manquante']));
}

// Tables autorisées
$tables_autorisees = ['ferme', 'fermier', 'veterinaire', 'vendeur', 'client', 'batiment', 'bande', 'equipement', 'fournisseur', 'aliment', 'magasin', 'commande', 'prophylaxie'];

if (!in_array($table, $tables_autorisees)) {
    die(json_encode(['success' => false, 'message' => 'Table non autorisée']));
}

// Routes des actions
switch ($action) {
    case 'list':
        afficherListe($table);
        break;
    case 'ajouter':
        ajouter($table);
        break;
    case 'modifier':
        modifier($table);
        break;
    case 'supprimer':
        supprimer($table);
        break;
    default:
        echo json_encode(['success' => false, 'message' => 'Action non reconnue']);
}

// Fonction pour afficher la liste
function afficherListe($table) {
    global $conn;
    $sql = "SELECT * FROM $table ORDER BY id DESC";
    $result = $conn->query($sql);
    
    if ($result) {
        $data = [];
        while ($row = $result->fetch_assoc()) {
            $data[] = $row;
        }
        echo json_encode(['success' => true, 'data' => $data]);
    } else {
        echo json_encode(['success' => false, 'message' => $conn->error]);
    }
}

// Fonction pour ajouter
function ajouter($table) {
    global $conn;
    
    $data = $_POST;
    unset($data['action']);
    unset($data['table']);
    
    $colonnes = implode(',', array_keys($data));
    $valeurs = implode("','", array_values($data));
    
    $sql = "INSERT INTO $table ($colonnes) VALUES ('$valeurs')";
    
    if ($conn->query($sql) === TRUE) {
        echo json_encode(['success' => true, 'message' => 'Élément ajouté avec succès', 'id' => $conn->insert_id]);
    } else {
        echo json_encode(['success' => false, 'message' => $conn->error]);
    }
}

// Fonction pour modifier
function modifier($table) {
    global $conn;
    
    $data = $_POST;
    $id = $data['id'] ?? '';
    unset($data['action']);
    unset($data['table']);
    unset($data['id']);
    
    if (empty($id)) {
        echo json_encode(['success' => false, 'message' => 'ID manquant']);
        return;
    }
    
    $update_parts = [];
    foreach ($data as $key => $value) {
        $update_parts[] = "$key = '$value'";
    }
    $update_string = implode(', ', $update_parts);
    
    $sql = "UPDATE $table SET $update_string WHERE id = $id";
    
    if ($conn->query($sql) === TRUE) {
        echo json_encode(['success' => true, 'message' => 'Élément modifié avec succès']);
    } else {
        echo json_encode(['success' => false, 'message' => $conn->error]);
    }
}

// Fonction pour supprimer
function supprimer($table) {
    global $conn;
    
    $id = $_POST['id'] ?? $_GET['id'] ?? '';
    
    if (empty($id)) {
        echo json_encode(['success' => false, 'message' => 'ID manquant']);
        return;
    }
    
    $sql = "DELETE FROM $table WHERE id = $id";
    
    if ($conn->query($sql) === TRUE) {
        echo json_encode(['success' => true, 'message' => 'Élément supprimé avec succès']);
    } else {
        echo json_encode(['success' => false, 'message' => $conn->error]);
    }
}

$conn->close();
?>
