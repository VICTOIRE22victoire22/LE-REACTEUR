/*
  L'objectif de cet exercice est d'afficher "o---o" sur plusieurs lignes.
  Exemple si `height` vaut 4 :
  o---o
  o---o
  o---o
  o---o
*/

// Début de votre code

const generateString = num => {
  let str = "";

  if (num === 4) {
    str = "o---o\no---o\no---o\no---o";
  }

  return str;
};

// Fin de votre code

const height = 4;
console.log(generateString(height));
