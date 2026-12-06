# FloraDesk – Gestion intelligente d'une pépinière

## Présentation

**FloraDesk** est une application web Front-End conçue pour faciliter la gestion des stocks d'une pépinière.

Elle permet de gérer les plantes, suivre les quantités disponibles, calculer la valeur du stock et consulter les conditions météorologiques d'une ville afin d'obtenir des conseils adaptés à l'entretien des plantes.

Le projet a été développé avec HTML, CSS et JavaScript Vanilla, sans framework Front-End.

## Fonctionnalités principales

### 1. Gestion des plantes (CRUD)

L'application permet de réaliser les opérations suivantes :

- **Ajouter :** ajouter une nouvelle plante avec ses informations.
- **Afficher :** consulter les plantes sous forme de cartes.
- **Modifier :** mettre à jour les informations d'une plante existante.
- **Supprimer :** supprimer une plante du stock.

Chaque plante contient les informations suivantes :

- Nom de la plante.
- Nom scientifique.
- Catégorie.
- Exposition.
- Fréquence d'arrosage.
- Quantité disponible.
- Prix unitaire.
- URL de l'image.

### 2. Tableau de bord

Un tableau de bord permet de suivre rapidement l'état du stock grâce à trois indicateurs :

- Nombre total de références de plantes.
- Quantité totale des plantes disponibles.
- Valeur totale du stock en DH.

La valeur du stock est calculée à partir de la quantité et du prix unitaire de chaque plante.

### 3. Recherche, filtrage et tri

L'application propose plusieurs outils pour retrouver facilement les plantes :

- Recherche par nom.
- Filtrage par catégorie.
- Tri alphabétique croissant et décroissant.
- Tri par prix croissant et décroissant.
- Tri par quantité croissante et décroissante.

Ces fonctionnalités peuvent être combinées pour faciliter la recherche.

### 4. Gestion du stock

FloraDesk permet de surveiller les quantités disponibles.

- Une quantité inférieure ou égale à 5 est considérée comme un stock faible.
- Une quantité supérieure à 5 est considérée comme un stock disponible.
- Une alerte informe l'utilisateur lorsqu'une plante ajoutée possède un stock faible.

### 5. Validation des formulaires

Les formulaires d'ajout et de modification disposent d'un système de validation JavaScript basé sur les expressions régulières (Regex).

Les contrôles concernent :

- Le nom de la plante.
- Le nom scientifique.
- La quantité.
- Le prix unitaire.
- L'URL de l'image.
- Le choix des catégories, de l'exposition et de l'arrosage.

Les messages d'erreur s'affichent lorsque les informations saisies sont incorrectes. L'ajout ou la modification est bloqué tant que tous les champs ne sont pas valides.

### 6. Persistance des données

L'application utilise **LocalStorage** pour conserver les données des plantes dans le navigateur.

Les principales opérations sont :

- Chargement initial des données depuis un fichier JSON.
- Sauvegarde des modifications dans LocalStorage.
- Conservation des données après actualisation de la page.

### 7. Météo et conseils d'entretien

FloraDesk intègre une fonctionnalité météo utilisant l'API **Open-Meteo**.

Elle permet de :

- Sélectionner une ville.
- Récupérer ses coordonnées géographiques.
- Consulter la température.
- Afficher les précipitations.
- Afficher la vitesse du vent.
- Adapter les conseils d'arrosage selon les conditions météorologiques.

Les données météorologiques sont récupérées à partir des coordonnées de la ville sélectionnée.

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure de l'application |
| CSS3 | Mise en forme et responsive design |
| JavaScript ES6+ | Logique et interactions |
| Regex | Validation des formulaires |
| LocalStorage | Stockage local des données |
| Fetch API | Récupération des données |
| JSON | Stockage des données initiales |
| Open-Meteo API | Données météorologiques |
| SweetAlert2 | Notifications et alertes |
| Git & GitHub | Gestion de versions |

## Structure du projet

```text
FloraDesk/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── script.js
│   ├── dom.js
│   ├── fetch.js
│   └── localstorage.js
│
├── data/
│   ├── plants.json
│   └── ville.json
│
├── assest/
│   └── ...
│
└── README.md
```

*Remarque : cette structure représente l'organisation générale du projet. Adapte les noms des dossiers et fichiers à ton dépôt réel.*

## Installation et lancement

### 1. Cloner le projet

```bash
git clone https://github.com/mehdifardouss/Plant-Inventory-Management.git
```

### 2. Accéder au dossier

```bash
cd Plant-Inventory-Management
```

### 3. Ouvrir le projet

Ouvrir le dossier dans Visual Studio Code.

### 4. Lancer l'application

Utiliser l'extension **Live Server** de Visual Studio Code pour lancer le fichier `index.html`.

> Le lancement avec un serveur local est recommandé pour permettre le chargement des fichiers JSON avec Fetch API.

## API utilisée

### Open-Meteo

FloraDesk utilise les services d'Open-Meteo pour récupérer les informations météorologiques.

Documentation officielle :

https://open-meteo.com/

### SweetAlert2

SweetAlert2 est utilisé pour afficher des notifications et des alertes interactives.

Documentation officielle :

https://sweetalert2.github.io/

## Objectifs pédagogiques

Ce projet permet de mettre en pratique plusieurs concepts du développement Front-End :

- Manipulation du DOM.
- Gestion des événements JavaScript.
- Fonctions réutilisables.
- Tableaux et objets JavaScript.
- Méthodes `map()`, `filter()`, `find()` et `reduce()`.
- Gestion des formulaires.
- Validation avec Regex.
- Manipulation du LocalStorage.
- Requêtes asynchrones avec Fetch API.
- Intégration d'une API externe.
- Organisation du code en plusieurs fichiers JavaScript.

## Auteur

**Mehdi Fardouss**

Développeur Web Front-End

- GitHub : https://github.com/mehdifardouss
- LinkedIn : https://www.linkedin.com/in/mahdi-fardouss-23a973436/

---

**FloraDesk – Simplifier la gestion de votre pépinière.**