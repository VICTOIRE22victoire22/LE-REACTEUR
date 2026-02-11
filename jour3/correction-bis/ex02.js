const generateString = (num) => {
  let str = "";

  // Début de votre code
  for (let i = 1; i <= num; i++) {
    // si on est au dernier tour de la boucle
    if (i === num) {
      // rajouter un "o" à str
      str = str + "o";
    } else {
      // rajouter un tiret à str si on est pas au dernier tour de la boucle :
      str = str + "-";
    }
  }

  // Fin de votre code

  return str;
};

console.log(generateString(1)); // Doit afficher `o`
console.log(generateString(2)); // Doit afficher `-o`
console.log(generateString(4)); // Doit afficher `---o`
console.log(generateString(19)); // Doit afficher `------------------o`
