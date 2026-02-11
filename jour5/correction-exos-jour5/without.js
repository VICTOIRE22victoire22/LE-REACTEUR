/*
  Description :
  Creates an array excluding all given values.

  Arguments :
  1) The array to inspect.
  2) The values to exclude.

  Returns :
  The new array of filtered values.
*/

// Début de votre code
const without = (tab, valuesToExclude) => {
  const newTab = [];

  // on va parcourir le tableau d'origine à l'aide d'une boucle
  for (let i = 0; i < tab.length; i++) {
    // si l'élément à l'index i n'est PAS présent dans valuesToExclude
    if (valuesToExclude.includes(tab[i]) === false) {
      // alors on l'ajoute à newTab
      newTab.push(tab[i]);
    }
  }

  return newTab;
};
// Fin de votre code

console.log(without([2, 1, 2, 3], [1, 2])); // Doit afficher `[3]`
