const swapCase = (str) => {
  // transformer notre string en tableau de lettres
  const lettersTab = str.split("");
  //   console.log(lettersTab); // [ 'H', 'e', 'l', 'l', 'o' ]
  // parcourir notre tableau de lettres à l'aide d'une boucle
  for (let i = 0; i < lettersTab.length; i++) {
    // si la lettre à l'index i est une minuscule,
    if (lettersTab[i] === lettersTab[i].toLowerCase()) {
      //  je la transforme en majuscule
      lettersTab[i] = lettersTab[i].toUpperCase();
    } else {
      // sinon je la transforme en minuscule
      lettersTab[i] = lettersTab[i].toLowerCase();
    }
  }

  //   console.log(lettersTab); // [ 'h', 'E', 'L', 'L', 'O' ]

  // retourner le tableau modifiée avec un .join
  return lettersTab.join("");
};

// console.log(swapCase("Hello")); // Affichera : "hELLO"
// console.log(swapCase("Le Reacteur")); // Affichera : "lE rEACTEUR"

// BONUS swapCasev2

const swapCasev2 = (tab) => {
  const resultTab = [];
  // on va parcourir le tableau :
  for (let i = 0; i < tab.length; i++) {
    // console.log(tab[i]); // affiche Hello, puis Le Reacteur
    resultTab.push(swapCase(tab[i]));
  }
  return resultTab;
};

console.log(swapCasev2(["Hello", "Le Reacteur"])); // Affichera : ["hELLO", "lE rEACTEUR"]
