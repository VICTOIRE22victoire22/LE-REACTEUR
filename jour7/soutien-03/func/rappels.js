// ============================================
// RAPPELS SUR LES FONCTIONS EN JAVASCRIPT
// ============================================

// --------------------------------------------
// 1. Qu'est-ce qu'une fonction ?
// --------------------------------------------
// Une fonction est un bloc de code réutilisable.
// Elle peut prendre des PARAMETRES (entrées) et RETOURNER une valeur (sortie).

// Syntaxe "arrow function" (fonction fléchée) :
// const nomFonction = (parametre1, parametre2) => {
//   // code à exécuter
//   return resultat;
// };

// --------------------------------------------
// 2. Exemple simple : additionner deux nombres
// --------------------------------------------
const myFunc = (a, b) => {
  // "a" et "b" sont les PARAMETRES de la fonction
  // Ils agissent comme des "boîtes vides" qui seront remplies lors de l'appel
  return a + b; // On RETOURNE le résultat de l'addition
};

// Pour utiliser la fonction, on l'APPELLE avec des ARGUMENTS :
// myFunc(2, 3) => retourne 5
// Ici, 2 remplace "a" et 3 remplace "b"

// --------------------------------------------
// 3. Exemple avec une chaîne de caractères
// --------------------------------------------
const doHomework = (subject) => {
  // "subject" est le paramètre - on ne sait pas encore quelle matière
  // Le template literal (`...`) permet d'insérer des variables avec ${...}
  return `Starting my ${subject} homework.`;
};

// Appel de la fonction avec "Javascript" comme argument
console.log(doHomework("Javascript")); // Affiche : "Starting my Javascript homework."

// On peut appeler la même fonction avec différents arguments :
// doHomework("Math")    => "Starting my Math homework."
// doHomework("React")   => "Starting my React homework."

// --------------------------------------------
// RESUME :
// - PARAMETRE : variable déclarée dans la définition de la fonction (a, b, subject)
// - ARGUMENT : valeur réelle passée lors de l'appel (2, 3, "Javascript")
// - RETURN : renvoie une valeur qu'on peut utiliser ou afficher
// --------------------------------------------
