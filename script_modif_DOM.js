// ============================================================
// script_modif_DOM.js
// Toutes les modifications de la page HTML sont effectuées ici
// via le DOM — le fichier HTML ne doit PAS être touché.
// Chaque modification est encapsulée dans une fonction dédiée.
// ============================================================


// ------------------------------------------------------------
// MODIFICATION N°1 — changeTitles()
// Change le titre principal et le sous-titre de la section hero
// ------------------------------------------------------------
function changeTitles() {
  // Récupère le premier (et unique) <h1> de la page : "Album Example"
  let mainTitle = document.querySelector("h1");

  // Remplace le texte du titre par le nouveau contenu
  mainTitle.textContent = "Ce que j'ai appris à TS4A";

  // Récupère le paragraphe de classe "lead" : le sous-titre de la section hero
  let subTitle = document.querySelector("p.lead");

  // Remplace le sous-titre par la description de TS4A
  subTitle.textContent =
    "TS4A est une formation qui, en 3 mois, à plein temps, vous apportera des connaissances actionnables pour vous permettre de voir plus loin. Chez nous, pas de professeurs, pas de locaux, mais un groupe de travail en présentiel. Après 12 semaines, les principaux langages et outils du web n'auront plus de secret pour vous !";
}


// ------------------------------------------------------------
// MODIFICATION N°2 — changeCallToActions()
// Change le texte et les URLs des deux boutons d'appel à l'action
// ------------------------------------------------------------
function changeCallToActions() {
  // Sélectionne tous les liens <a> de la section hero (.col.mx-auto)
  // Les deux boutons sont les seuls <a> dans ce bloc central
  let heroButtons = document.querySelectorAll("section .col-lg-6 a");

  // Premier bouton : "Main call to action"
  // Modifie son texte d'affichage
  heroButtons[0].textContent = "OK je veux tester !";

  // Ajoute l'URL de destination via l'attribut href
  heroButtons[0].setAttribute("href", "http://www.techschool4afreeka.org");

  // Deuxième bouton : "Secondary action"
  // Modifie son texte d'affichage
  heroButtons[1].textContent = "Non Merci";

  // Ajoute l'URL de destination via l'attribut href
  heroButtons[1].setAttribute("href", "https://www.pole-emploi.fr/accueil/");
}


// ------------------------------------------------------------
// MODIFICATION N°3 — changeLogoName()
// Modifie le nom "Album" dans la navbar et augmente sa taille
// ------------------------------------------------------------
function changeLogoName() {
  // Sélectionne le lien de classe "navbar-brand" : le logo/nom dans la navbar
  let navbarBrand = document.querySelector(".navbar-brand");

  // Remplace le texte "Album" par "TS4A Experience"
  navbarBrand.textContent = "TS4A Experience";

  // Augmente la taille de la police à 2em pour le faire ressortir
  navbarBrand.style.fontSize = "2em";
}


// ------------------------------------------------------------
// MODIFICATION N°4 — populateImages()
// Insère une image dans chacune des 9 cards à partir d'un tableau d'URLs
// ------------------------------------------------------------
function populateImages() {
  // Tableau contenant les URLs des 9 images à insérer (une par card)
  let imagesArray = [
    "https://img.icons8.com/color/480/000000/html-5.png",          // HTML
    "https://img.icons8.com/color/480/000000/css3.png",            // CSS
    "https://img.icons8.com/color/480/000000/javascript.png",      // JavaScript
    "https://img.icons8.com/color/480/000000/ruby-programming-language.png", // Ruby
    "https://img.icons8.com/color/480/000000/bootstrap.png",       // Bootstrap
    "https://img.icons8.com/color/480/000000/github.png",          // GitHub
    "http://jeudisdulibre.be/wp-content/uploads/2014/02/Ruby_on_Rails-logo.png", // Ruby on Rails
    "https://avatars2.githubusercontent.com/u/25484553?s=200&v=4", // TS4A
    "https://img.icons8.com/color/480/000000/heroku.png",          // Heroku
  ];

  // Récupère toutes les balises <img> présentes dans les cards
  let cardImages = document.querySelectorAll(".card img");

  // Boucle sur chaque image : i correspond à l'index dans le tableau d'URLs
  for (let i = 0; i < cardImages.length; i++) {
    // Remplace le src placeholder par l'URL réelle de l'image
    cardImages[i].setAttribute("src", imagesArray[i]);

    // Met à jour l'attribut alt avec le nom de la technologie (via l'URL)
    cardImages[i].setAttribute("alt", "Logo technologie " + (i + 1));
  }
}


// ------------------------------------------------------------
// MODIFICATION N°5 — deleteLastCards()
// Supprime les 3 dernières cards via une boucle
// ------------------------------------------------------------
function deleteLastCards() {
  // On répète 3 fois la suppression de la dernière card
  for (let i = 0; i < 3; i++) {
    // Récupère la liste des colonnes (.col) contenant chaque card
    let allCols = document.querySelectorAll(".row.row-cols-1 > .col");

    // Supprime la dernière colonne (dernière card) de la liste
    // lastElementChild n'est pas utilisé ici car querySelectorAll retourne une NodeList
    allCols[allCols.length - 1].remove();
  }
}


// ------------------------------------------------------------
// MODIFICATION N°6 — changeCardsText()
// Remplace le texte des 3 premières cards par des descriptions techniques
// ------------------------------------------------------------
function changeCardsText() {
  // Tableau des nouveaux textes pour les 3 premières cards
  let cardTexts = [
    // Texte pour la card HTML
    "L'HyperText Markup Language, généralement abrégé HTML, est le langage de balisage conçu pour représenter les pages web",

    // Texte pour la card CSS
    "Les feuilles de style en cascade, généralement appelées CSS de l'anglais Cascading Style Sheets, forment un langage informatique qui décrit la présentation des documents HTML et XML",

    // Texte pour la card JavaScript
    "JavaScript est un langage de programmation de scripts principalement employé dans les pages web interactives mais aussi pour les serveurs. C'est un langage orienté objet à prototype.",
  ];

  // Sélectionne tous les paragraphes <p> de classe "card-text"
  let cardParagraphs = document.querySelectorAll(".card-text");

  // Boucle sur les 3 premiers paragraphes uniquement
  for (let i = 0; i < cardTexts.length; i++) {
    // Remplace le texte générique par la description technique correspondante
    cardParagraphs[i].textContent = cardTexts[i];
  }
}


// ------------------------------------------------------------
// MODIFICATION N°7 — changeViewButtons()
// Passe tous les boutons "View" en vert (btn-success)
// sans toucher aux boutons "Edit"
// ------------------------------------------------------------
function changeViewButtons() {
  // Sélectionne tous les boutons présents dans les footers des cards
  let allCardButtons = document.querySelectorAll(".card-footer button");

  // Boucle sur chaque bouton récupéré
  for (let i = 0; i < allCardButtons.length; i++) {
    // Vérifie que le bouton est bien un bouton "View" (et non "Edit")
    if (allCardButtons[i].textContent === "View") {
      // Supprime la classe de style "outline gris"
      allCardButtons[i].classList.remove("btn-outline-secondary");

      // Ajoute la classe Bootstrap "vert" pour le bouton de succès
      allCardButtons[i].classList.add("btn-success");
    }
  }
}


// ------------------------------------------------------------
// MODIFICATION N°8 — createSecondRow()
// Crée une nouvelle ligne .row après celle des cards existantes,
// puis déplace la 3ème card (JS) dans cette nouvelle ligne
// ------------------------------------------------------------
function createSecondRow() {
  // Sélectionne la première rangée de cards (celle qui contient les cards actuelles)
  let firstRow = document.querySelector(".row.row-cols-1");

  // Crée un nouvel élément <div> qui servira de deuxième ligne
  let secondRow = document.createElement("div");

  // Ajoute les classes Bootstrap nécessaires pour la même mise en page responsive
  secondRow.classList.add("row", "row-cols-1", "row-cols-sm-2", "row-cols-md-3", "g-3", "mt-3");

  // Insère la nouvelle ligne juste après la première, dans le même conteneur
  firstRow.parentNode.insertBefore(secondRow, firstRow.nextSibling);

  // Récupère la 3ème colonne (.col) de la première rangée (index 2 = 3ème élément)
  let thirdCol = firstRow.querySelectorAll(":scope > .col")[2];

  // Déplace la 3ème card de la première rangée vers la deuxième
  // appendChild retire automatiquement l'élément de son emplacement d'origine
  secondRow.appendChild(thirdCol);
}


// ============================================================
// APPEL DES FONCTIONS
// Les fonctions sont appelées dans l'ordre logique des modifications
// pour éviter les conflits (ex : supprimer avant de modifier)
// ============================================================

// Modification 1 : changement des titres
changeTitles();

// Modification 2 : changement des boutons d'appel à l'action
changeCallToActions();

// Modification 3 : changement du logo dans la navbar
changeLogoName();

// Modification 4 : insertion des images dans les cards
populateImages();

// Modification 5 : suppression des 3 dernières cards
deleteLastCards();

// Modification 6 : remplacement des textes des 3 premières cards
// (appelé APRÈS deleteLastCards pour n'avoir que 6 cards, donc textes[0-2] bien ciblés)
changeCardsText();

// Modification 7 : passage des boutons "View" en vert
changeViewButtons();

// Modification 8 : création de la deuxième ligne et déplacement de la card JS
createSecondRow();
