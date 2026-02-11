/*
  Résultat à afficher dans le terminal avant de passer à l'exercice suivant :
  Reacteur

  Aide :
  Faites preuve d'imagination et créez autant de variables que nécessaire pour obtenir le résultat demandé.
*/

const str = "rEACTEUR";

// Début de votre code
const firstLetter = str.charAt(0).toUpperCase();

const otherLetters = str.substring(1).toLowerCase();

const result = firstLetter + otherLetters;
// Fin de votre code

console.log(result); // Doit afficher `Reacteur` dans le terminal
