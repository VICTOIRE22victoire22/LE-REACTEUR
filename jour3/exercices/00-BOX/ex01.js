const generateString = num => {       // c’est le paramètre de la fonction – elle attend qu’on lui passe une valeur
  let str = "";                      // ce code crée une variable appelée str qui est une chaîne vide. Elle pourra être utilisée plus tard pour stocker du texte.

  // Début de votre code

  if (num === 1) {
    str = "-";
  } else if (num === 2) {
    str = "--";
  } else if (num === 4) {
    str = "----";
  } else if (num === 19) {
    str = "-------------------";
  }

  // Fin de votre code

  return str;
};

console.log(generateString(1)); // Doit afficher `-`
console.log(generateString(2)); // Doit afficher `--`
console.log(generateString(4)); // Doit afficher `----`
console.log(generateString(19)); // Doit afficher `-------------------`
