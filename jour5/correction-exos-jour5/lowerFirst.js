/*
  Description :
  Converts the first character of string to lower case.

  Arguments :
  1) The string to convert.

  Returns :
  The converted string.
*/

// Début de votre code
const lowerFirst = (str) => {
  // 1 : string methods
  //   let newStr = "";
  //   for (let i = 0; i < str.length; i++) {
  //     // console.log(str[i]); // affiche les lettres une par une
  //     if (i === 0) {
  //       // si c'est la première lettre,
  //       // je l'ajoute en minuscule :
  //       newStr += str[i].toLowerCase();
  //     } else {
  //       newStr += str[i];
  //     }
  //   }
  //   return newStr;

  // 1-bis : other string methods :
  //   let newStr = "";
  //   newStr = newStr + str[0].toLowerCase();
  //   for (let i = 1; i < str.length; i++) {
  //     // console.log(str[i]); // affiche les lettres une par une
  //     newStr += str[i];
  //   }
  //   return newStr;

  // 2 : array method
  // on va convertir la string en tableau de lettres
  const lettersTab = str.split("");
  //   console.log(lettersTab); // [ 'F', 'r', 'e', 'd' ]
  // modifier le premier element de ce tableau (donc la première lettre)
  lettersTab[0] = lettersTab[0].toLowerCase();
  // retransformer le tableau de lettres en string
  return lettersTab.join("");
};
// Fin de votre code

console.log(lowerFirst("Fred")); // Doit afficher `fred`

console.log(lowerFirst("FRED")); // Doit afficher `fRED`
