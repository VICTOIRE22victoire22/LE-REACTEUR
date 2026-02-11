const wordCount = (str) => {
  // commencons par "nettoyer" notre chaine de caractères :
  let trimedString = str.trim();
  // prévenons les exceptions :
  if (trimedString === "") {
    return 0;
  }
  // comment compter le nombre de mots d'une chaine de caractères ?
  // le nombre de mots d'une string correspond au nombre d'espaces dans la string + 1
  // nous allons donc compter les espaces dans la chaine de caractères
  // pour se faire, nous allons parcourir la chaine à l'aide d'une boucle
  // on va créer un compteur d'espaces :
  let spacesCounter = 0;
  let isPreviousCharacterWasSpace = false;

  for (let i = 0; i < trimedString.length; i++) {
    // console.log(str[i]);
    // si le caractère est un espace, alors, on incrémente le compteur
    if (trimedString[i] === " ") {
      if (isPreviousCharacterWasSpace === false) {
        spacesCounter++;
      }
      isPreviousCharacterWasSpace = true;
    } else {
      isPreviousCharacterWasSpace = false;
    }
  }
  // terminons en retournant le counter :
  return spacesCounter + 1;
};

console.log(wordCount("one   22 three"));
