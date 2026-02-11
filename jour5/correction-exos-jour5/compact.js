/*
  Description :
  Creates an array with all falsey values removed. The values false, null, 0, "", undefined, and NaN are falsey.

  Arguments :
  1) The array to compact.

  Returns :
  The new array of filtered values.
*/

// Début de votre code
const compact = (tab) => {
  const newTab = [];
  for (let i = 0; i < tab.length; i++) {
    // si l'élément de tab à l'index i est truthy
    if (tab[i]) {
      // ⚠️ n'est pas équivalent à tab[i] === true
      // on l'ajoute à notre nouveau tableau
      newTab.push(tab[i]);
    }
  }
  return newTab;
};
// Fin de votre code

console.log(compact([0, 1, false, 2, "", 3])); // Doit afficher `[1, 2, 3]`
