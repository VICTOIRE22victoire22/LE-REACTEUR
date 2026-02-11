/*
  Description :
  Gets the first element of array.

  Arguments :
  1) The array to query.

  Returns :
  The first element of array.
*/

const originTab = [2, 3, 4];
// Début de votre code
const head = (tab) => {
  // 1
  return tab[0]; // cette méthode est conseillée car ne modifie pas le tableau original
  // 2
  //   return tab.shift();
};
// Fin de votre code

console.log(head(originTab)); // Doit afficher `2`

console.log(originTab);
