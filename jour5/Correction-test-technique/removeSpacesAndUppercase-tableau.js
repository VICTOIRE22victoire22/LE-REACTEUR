const str = "Hello, world! How are you?";

const removeSpacesAndUpperCase = (string) => {
  // ici, nous allons faire un split avec un espace comme argument, cela nous donnera un "tableau de mots", c'est à dire un tableau dont les éléments constituent notre string, mais dont les espaces ont été retirés :
  const tabWithoutSpaces = string.split(" ");
  // ensuite, nous reformons une string, en faisant un join, mais sans espace : ainsi, dans la manoeuvre, les espaces ont disparus !
  const stringWithoutSpaces = tabWithoutSpaces.join("");
  // pour finir, nous devons transformer cette string en majuscules :
  const finalString = stringWithoutSpaces.toUpperCase();
  // n'oublions pas de retourner la string :
  return finalString;
};
console.log(removeSpacesAndUpperCase(str)); // Résultat attendu : "HELLO,WORLD!HOWAREYOU?"


// Notez que cette solution peut s'écrire en une seule ligne :
// const removeSpacesAndUpperCase = (string) => {
//   return string.split(" ").join("").toUpperCase();
// };