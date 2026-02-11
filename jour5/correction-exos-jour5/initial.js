/*
  Description :
  Gets all but the last element of array.

  Arguments :
  1) The array to query.
  
  Returns :
  The slice of array.
*/

// Début de votre code
const initial = (tab) => {
  return tab.slice(0, -1); // équivaut à `tab.slice(0, tab.length - 1)`

  // modifie le tab original :
  //   tab.pop();
  //   return tab;

  // méthode "overkill" :
  //   const newTab = [];
  //   for (let i = 0; i < tab.length; i++) {
  //     if (i !== tab.length - 1) {
  //       newTab.push(tab[i]);
  //     }
  //   }
  //   return newTab;
};
// Fin de votre code

console.log(initial([1, 2, 3])); // Doit afficher `[1, 2]`
