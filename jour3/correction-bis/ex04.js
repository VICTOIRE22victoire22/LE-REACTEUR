/*
  L'objectif de cet exercice est d'afficher "o---o" sur plusieurs lignes.
  Exemple si `height` vaut 4 :
  o---o
  o---o
  o---o
  o---o
*/

// Début de votre code
const generateString = (num) => {
  // générer une chaine de cractères vide
  let str = "";

  for (let j = 0; j < num; j++) {
    // on va commencer par générer un ligne : "o---o" a l'aide d'un boucle
    for (let i = 0; i < 5; i++) {
      // si on est au premier tour OU au dernier tour de notre boucle
      if (i === 0 || i === 4) {
        // on ajoute un "o" à str
        str += "o"; // équivaut à str = str + "o"
      }
      // sinon
      else {
        str += "-"; // équivaut à str = str + "-"
      }
      // on ajoute un "-" à str
    }

    // si on est pas au dernier tour :
    if (j !== num - 1) {
      // on met un retour à la ligne (la condition sert à ne pas avoir un retour à la ligne en trop)
      str = str + "\n";
    }
  }

  return str;
};
// Fin de votre code

const height = 4;
console.log(generateString(height));
