// déclarer la fonction swapcase
const swapCase = (str) => {
  // créer une nouvelle chaîne de caractère
  let swapedStr = "";
  // passer en revue (à l'aide d'une boucle) la chaine initiale pour checker chacune des lettres
  for (let i = 0; i < str.length; i++) {
    // console.log(str[i]);
    let currentLetter = str[i];
    // si la lettre est une majuscule
    if (currentLetter === currentLetter.toUpperCase()) {
      // je l'ajoute dans la nouvelle chaine, en minuscule
      swapedStr = swapedStr + currentLetter.toLowerCase();
    } else {
      // sinon, je l'ajoute en majuscule
      swapedStr = swapedStr + currentLetter.toUpperCase();
    }
  }
  return swapedStr;

  // retourner (hors de la boucle) le nouvelle chaine ainsi formée
};

console.log(swapCase("Hello")); // Affichera : "hELLO"
console.log(swapCase("Le Reacteur")); // Affichera : "lE rEACTEUR"
