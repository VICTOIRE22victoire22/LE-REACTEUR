const reverseString = (str) => {
  // on crée une nouvelle chaine de caractères
  let newStr = "";
  // on va parcourir la string initiale en ordre inverse (grace à une boucle)
  for (let i = str.length - 1; i >= 0; i--) {
    // console.log(str[i]); // ou str.charAt(i)
    // pour ajouter les lettres une par une (en concaténant) dans la nouvelle string
    newStr = newStr + str[i];
  }
  return newStr;
};

console.log(reverseString("Le Reacteur"));
