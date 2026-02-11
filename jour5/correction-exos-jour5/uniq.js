/*
  Description :
  Creates a duplicate-free version of an array, in which only the first occurrence
  of each element is kept. The order of result values is determined by the order
  they occur in the array.

  Arguments :
  1) The array to inspect.
  
  Returns :
  The new duplicate free array.
*/

// Début de votre code
const uniq = (tab) => {
  // on va créer un nouveau tableau
  const newTab = [];
  // on va parcourir le tableau d'origine (à l'aide d'une boucle)
  for (let i = 0; i < tab.length; i++) {
    // si l'élément à l'index i n'est pas DEJA dans newTab, alors on l'ajoute :
    // if (newTab.indexOf(tab[i]) === -1) {
    //   newTab.push(tab[i]);
    // }
    if (newTab.includes(tab[i]) === false) {
      newTab.push(tab[i]);
    }
  }
  return newTab;
};
// Fin de votre code

console.log(uniq([2, 1, 2])); // Doit afficher `[2, 1]`
console.log(uniq([1, 2, 3, 4, 5, 4, 3, 2, 1])); // Doit afficher `[1, 2, 3, 4, 5]`
