const replace = (str, toReplace, replacing) => {
  // créer une chaine vide (qui sera le resultat (donc la valeur de retour))
  let result = "";
  // une boucle pour parcourir la chaine
  for (let i = 0; i < str.length; i++) {
    // dans celle-ci on fera une condition
    if (str[i] === toReplace) {
      result = result + replacing;
    } else {
      result = result + str[i];
    }
  }
  // retourner la chaine modifiée
  return result;
};

console.log(replace("Le Reacteur", "R", "X"));

console.log(replace("Allons manger !! PLZZZZZZ", "l", "v"));
