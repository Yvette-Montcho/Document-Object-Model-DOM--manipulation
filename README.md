# DOM-manipulation

## Présentation du projet

Ce projet illustre la puissance de JavaScript pour transformer une page HTML sans jamais toucher au code HTML lui-même.  
À partir d'une page Bootstrap "Album" vierge, **8 fonctions JavaScript** modifient intégralement le contenu, les styles et la structure de la page via le **DOM (Document Object Model)**.

### Modifications réalisées

| #  | Fonction               | Description                                                                 |
|----|------------------------|-----------------------------------------------------------------------------|
| 1  | `changeTitles()`       | Change le titre principal et le sous-titre de la section héro               |
| 2  | `changeCallToActions()`| Modifie le texte et les URLs des deux boutons d'appel à l'action            |
| 3  | `changeLogoName()`     | Renomme le logo de la navbar et augmente sa taille à 2em                    |
| 4  | `populateImages()`     | Insère les logos des technologies dans les 9 cards via un tableau d'URLs    |
| 5  | `deleteLastCards()`    | Supprime les 3 dernières cards via une boucle                               |
| 6  | `changeCardsText()`    | Remplace le texte des 3 premières cards par des descriptions techniques     |
| 7  | `changeViewButtons()`  | Passe tous les boutons "View" en vert (`btn-success`)                       |
| 8  | `createSecondRow()`    | Crée une nouvelle ligne et y déplace la 3ème card (JavaScript)              |

---

## Structure du projet

```
dom-manipulation-ts4a/
├── exo_modif_DOM.html      # Page HTML de base (Bootstrap Album) - NE PAS MODIFIER
├── script_modif_DOM.js     # Toutes les manipulations DOM en JavaScript
└── README.md               # Ce fichier
```

---

## Technologies utilisées

- **HTML5** - structure de la page
- **Bootstrap 5.3** - mise en page responsive (chargé via CDN)
- **JavaScript (ES6)** - manipulation du DOM

---

## Exécuter le projet avec VS Code

### Prérequis : extensions VS Code à installer

Avant de lancer le projet, installe les extensions suivantes dans VS Code :

| Extension | Identifiant | Utilité |
|-----------|-------------|---------|
| **Live Server** | `ritwickdey.LiveServer` | Ouvre la page HTML dans le navigateur avec rechargement automatique |
| **Prettier - Code formatter** | `esbenp.prettier-vscode` | Formate automatiquement le code HTML, CSS et JS |
| **ESLint** | `dbaeumer.vscode-eslint` | Détecte les erreurs JavaScript en temps réel |
| **JavaScript (ES6) code snippets** | `xabikos.JavaScriptSnippets` | Auto-complétion des fonctions JS courantes |
| **HTML CSS Support** | `ecmel.vscode-html-css` | Auto-complétion des classes CSS dans le HTML |

**Pour installer une extension :**  
`Ctrl + Shift + X` → rechercher le nom → cliquer sur **Install**

---

### Étapes pour lancer le projet

1. **Cloner le dépôt** (ou télécharger le ZIP depuis GitHub)
   ```bash
   git clone https://github.com/TON_USERNAME/dom-manipulation-ts4a.git
   cd dom-manipulation
   ```

2. **Ouvrir le dossier dans VS Code**
   ```bash
   code .
   ```
   Ou via le menu : `Fichier > Ouvrir le dossier...`

3. **Lancer avec Live Server**
   - Clic droit sur `exo_modif_DOM.html` dans l'explorateur de fichiers VS Code
   - Sélectionner **"Open with Live Server"**
   - La page s'ouvre automatiquement dans votre navigateur par défaut

4. **Observer le résultat**  
   La page se charge en HTML brut, puis JavaScript s'exécute et transforme instantanément toute la page.

5. **Déboguer si nécessaire**  
   - Ouvrir les outils développeur : `F12` dans le navigateur
   - Onglet **Console** : affiche les erreurs JavaScript
   - Onglet **Elements** : permet d'inspecter le DOM modifié en temps réel

---

## Concepts DOM illustrés

```javascript
// Sélectionner un élément
document.querySelector(".navbar-brand")

// Modifier le texte
element.textContent = "nouveau texte"

// Modifier un attribut
element.setAttribute("href", "https://example.com")

// Modifier le style CSS
element.style.fontSize = "2em"

// Ajouter / retirer une classe CSS
element.classList.add("btn-success")
element.classList.remove("btn-outline-secondary")

// Créer un élément
document.createElement("div")

// Déplacer / ajouter un élément
parent.appendChild(element)

// Supprimer un élément
element.remove()
```

---

## Licence

Ce projet est réalisé dans le cadre de la formation **ETP4A** Semaine 8, Jour 5.
