const generateString = (num) => {
  let str = "";

  // Début de votre code
  // pour répéter l'instruction, il nous faut une boucle :
  for (let i = 1; i <= num; i++) {
    // rajouter un tiret à str :
    str = str + "-";
  }
  // Fin de votre code

  return str;
};

console.log(generateString(1)); // Doit afficher `-`
console.log(generateString(2)); // Doit afficher `--`
console.log(generateString(4)); // Doit afficher `----`
console.log(generateString(19)); // Doit afficher `-------------------`
