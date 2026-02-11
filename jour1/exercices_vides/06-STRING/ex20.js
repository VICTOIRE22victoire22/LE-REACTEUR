/*
  Résultat à afficher dans le terminal avant de passer à l'exercice suivant :
  Reacteur

  Aide :
  Faites preuve d'imagination et créez autant de variables que nécessaire pour obtenir le résultat demandé.
*/

const str = "rEACTEUR";

// Début de votre code
const firstLetter = str.charAt(0).toUpperCase();           // Récupère la première lettre de la chaîne 'str', la convertit en majuscule

const otherLetters = str.substring(1).toLowerCase();       // Récupère le reste de la chaîne (à partir du 2ème caractère), et le convertit en minuscules

const result = firstLetter + otherLetters;                 // Concatène la première lettre en majuscule avec le reste de la chaîne en minuscules
// Fin de votre code

console.log(result); // Doit afficher `Reacteur` dans le terminal
