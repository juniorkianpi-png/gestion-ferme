// Variables globales
let tableActive = '';
let modeFormulaire = 'ajouter'; // 'ajouter' ou 'modifier'
let idEnCours = null;

// Définition des colonnes pour chaque table
const colonnePourTable = {
    ferme: ['id', 'nom', 'localisation', 'capacite'],
    fermier: ['id', 'nom', 'email', 'telephone', 'dateEmbauche', 'ferme_id'],
    veterinaire: ['id', 'nom', 'specialite', 'telephone', 'email', 'ferme_id'],
    vendeur: ['id', 'nom', 'telephone', 'email', 'commission'],
    client: ['id', 'nom', 'adresse', 'telephone', 'email'],
    batiment: ['id', 'type', 'capacite', 'etat', 'ferme_id'],
    bande: ['id', 'dateArrivee', 'quantite', 'race', 'sante', 'batiment_id'],
    equipement: ['id', 'type', 'dateAchat', 'etat', 'ferme_id'],
    fournisseur: ['id', 'nom', 'adresse', 'telephone', 'email'],
    aliment: ['id', 'type', 'quantite', 'prix', 'fournisseur_id'],
    magasin: ['id', 'localisation', 'capacite', 'stock'],
    commande: ['id', 'dateCommande', 'quantite', 'prix', 'statut', 'client_id', 'vendeur_id'],
    prophylaxie: ['id', 'type', 'dateApplication', 'bande_id', 'veterinaire_id']
};

// Étiquettes pour les champs
const labelsPourChamp = {
    id: 'ID',
    nom: 'Nom',
    localisation: 'Localisation',
    capacite: 'Capacité',
    email: 'Email',
    telephone: 'Téléphone',
    dateEmbauche: 'Date d\'embauche',
    ferme_id: 'ID Ferme',
    specialite: 'Spécialité',
    commission: 'Commission',
    adresse: 'Adresse',
    type: 'Type',
    etat: 'État',
    batiment_id: 'ID Bâtiment',
    dateArrivee: 'Date d\'arrivée',
    quantite: 'Quantité',
    race: 'Race',
    sante: 'Santé',
    dateAchat: 'Date d\'achat',
    fournisseur_id: 'ID Fournisseur',
    prix: 'Prix',
    stock: 'Stock',
    dateCommande: 'Date de commande',
    statut: 'Statut',
    client_id: 'ID Client',
    vendeur_id: 'ID Vendeur',
    dateApplication: 'Date d\'application',
    bande_id: 'ID Bande',
    veterinaire_id: 'ID Vétérinaire'
};

// Types d'input pour chaque champ
const typesInput = {
    dateEmbauche: 'date',
    dateAchat: 'date',
    dateArrivee: 'date',
    dateCommande: 'date',
    dateApplication: 'date',
    email: 'email',
    telephone: 'tel',
    prix: 'number',
    quantite: 'number',
    capacite: 'number',
    commission: 'number',
    stock: 'number'
};

// Charger les données d'une table
async function chargerTable(table) {
    tableActive = table;
    
    // Mettre à jour les boutons du menu
    document.querySelectorAll('.menu-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    try {
        const response = await fetch(`api.php?action=list&table=${table}`);
        const result = await response.json();

        if (result.success) {
            afficherTableau(table, result.data);
        } else {
            afficherMessage('Erreur: ' + result.message, 'error');
        }
    } catch (error) {
        afficherMessage('Erreur de chargement: ' + error, 'error');
    }
}

// Afficher le tableau
function afficherTableau(table, data) {
    let html = '<table><thead><tr>';
    
    // Entêtes
    const colonnes = colonnePourTable[table];
    colonnes.forEach(col => {
        const label = labelsPourChamp[col] || col;
        html += `<th>${label}</th>`;
    });
    html += '<th>Actions</th></tr></thead><tbody>';

    // Lignes
    if (data.length === 0) {
        html += '<tr><td colspan="' + (colonnes.length + 1) + '" style="text-align: center; color: #999;">Aucune donnée</td></tr>';
    } else {
        data.forEach(row => {
            html += '<tr>';
            colonnes.forEach(col => {
                const valeur = row[col] || '-';
                html += `<td>${valeur}</td>`;
            });
            html += `<td class="action-buttons">
                <button class="btn-modifier" onclick="afficherFormulaireModifier(${row.id})">Modifier</button>
                <button class="btn-supprimer" onclick="supprimerElement(${row.id})">Supprimer</button>
            </td></tr>`;
        });
    }

    html += '</tbody></table>';
    document.getElementById('tableau-container').innerHTML = html;
}

// Afficher le formulaire pour ajouter
function afficherFormulaireAjouter() {
    if (!tableActive) {
        afficherMessage('Veuillez sélectionner une catégorie d\'abord', 'error');
        return;
    }
    modeFormulaire = 'ajouter';
    idEnCours = null;
    genererFormulaire();
}

// Afficher le formulaire pour modifier
async function afficherFormulaireModifier(id) {
    modeFormulaire = 'modifier';
    idEnCours = id;
    
    try {
        const response = await fetch(`api.php?action=list&table=${tableActive}`);
        const result = await response.json();

        if (result.success) {
            const element = result.data.find(e => e.id == id);
            if (element) {
                genererFormulaire(element);
            }
        }
    } catch (error) {
        afficherMessage('Erreur: ' + error, 'error');
    }
}

// Générer le formulaire
function genererFormulaire(data = null) {
    const colonnes = colonnePourTable[tableActive];
    let html = '';

    colonnes.forEach(col => {
        if (col === 'id') return; // Ne pas modifier l'ID

        const label = labelsPourChamp[col] || col;
        const type = typesInput[col] || 'text';
        const valeur = data ? (data[col] || '') : '';

        html += `
            <div class="form-group">
                <label for="${col}">${label}:</label>
                <input type="${type}" id="${col}" name="${col}" value="${valeur}" required>
            </div>
        `;
    });

    document.getElementById('form-fields').innerHTML = html;
    document.getElementById('modal-titre').textContent = modeFormulaire === 'ajouter' ? 'Ajouter un élément' : 'Modifier l\'élément';
    document.getElementById('modal').classList.add('show');
}

// Soumettre le formulaire
async function soumettreFormulaire(event) {
    event.preventDefault();

    const formData = new FormData(document.getElementById('form-element'));
    formData.append('action', modeFormulaire);
    formData.append('table', tableActive);

    if (modeFormulaire === 'modifier') {
        formData.append('id', idEnCours);
    }

    try {
        const response = await fetch('api.php', {
            method: 'POST',
            body: formData
        });
        const result = await response.json();

        if (result.success) {
            afficherMessage(result.message, 'success');
            fermerModal();
            chargerTable(tableActive);
        } else {
            afficherMessage('Erreur: ' + result.message, 'error');
        }
    } catch (error) {
        afficherMessage('Erreur: ' + error, 'error');
    }
}

// Supprimer un élément
async function supprimerElement(id) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet élément ?')) {
        return;
    }

    const formData = new FormData();
    formData.append('action', 'supprimer');
    formData.append('table', tableActive);
    formData.append('id', id);

    try {
        const response = await fetch('api.php', {
            method: 'POST',
            body: formData
        });
        const result = await response.json();

        if (result.success) {
            afficherMessage(result.message, 'success');
            chargerTable(tableActive);
        } else {
            afficherMessage('Erreur: ' + result.message, 'error');
        }
    } catch (error) {
        afficherMessage('Erreur: ' + error, 'error');
    }
}

// Fermer le modal
function fermerModal() {
    document.getElementById('modal').classList.remove('show');
}

// Afficher un message
function afficherMessage(message, type) {
    const container = document.getElementById('tableau-container');
    const messageHtml = `<div class="message ${type}">${message}</div>`;
    container.innerHTML = messageHtml + container.innerHTML;

    setTimeout(() => {
        const msg = container.querySelector('.message');
        if (msg) msg.remove();
    }, 3000);
}

// Fermer le modal quand on clique en dehors
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target == modal) {
        fermerModal();
    }
}
