// pour installer un package via npm  dans votre projet :

// ETAPE 1 : SITUER SON TERMINAL AU BON ENDROIT

// S'assurer que on se trouve à la racine du projet

// ETAPE 2 : POUR INITIALISER VOTRE PROJET, vous devrez commencer par faire la commande suivante :
// npm init -y

// cela aura pour effet de créer le fichier `package.json`
// ce fichier toutes les informations de votre projet

// ETAPE 3 : installer le package axios grâce à la commande `npm install axios`
// a créé un fichier package-lock.json : contient toutes les infos concernant les sources grâce auxquelles vous avez télécharger les packages
// a créé une clef "dependencies" dans le fichier package.json, qui permet de lister toutes les dependances necessaires à la bonne exécution du projet
// a créé un dossier node_modules contenant le code source de tous les packages que vous avez télécharger dans votre projet

const tab = require("./export");

console.log(tab);
