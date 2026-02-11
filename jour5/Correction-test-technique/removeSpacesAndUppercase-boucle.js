const str = "Hello, world! How are you?";

const removeSpacesAndUpperCase = (string) => {
  // création d'une string vide à laquelle on rajoutera les lettres une par une, en omettant les espaces (via une condition)
  let stringWithoutSpaces = "";
  // boucle parcourant la chaîne de caractères
  for (let i = 0; i < string.length; i++) {
    // si le caractère n'est pas un espace
    if (string[i] !== " ") {
      // on l'ajoute à notre chaîne
      stringWithoutSpaces += string[i];
    }
  }
  // on retourne la chaîne de carctère transformée en majuscules
  return stringWithoutSpaces.toUpperCase();
};
console.log(removeSpacesAndUpperCase(str)); // Résultat attendu : "HELLO,WORLD!HOWAREYOU?"