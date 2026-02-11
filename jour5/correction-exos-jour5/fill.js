/*
  Description :
  Fills elements of array with value.

  Arguments :
  1) The array with values.
  2) The value to fill array with.

  Returns :
  The filled array.
*/

// Début de votre code
const fill = (tab, value) => {
  // créer un nouveau tableau
  const newTab = [];
  // faire une boucle qui fait autant de tours que la longueur du tableau d'origine
  for (let i = 0; i < tab.length; i++) {
    // a chacun des tours j'ajoute "value" à mon nouveau tableau avec un push
    newTab.push(value);
  }
  // ne pas oublier le return (HORS boucle)
  return newTab;
};
// Fin de votre code

console.log(fill([1, 2, 3], "a")); // Doit afficher `['a', 'a', 'a']`

console.log(fill(["Hello", "World"], "Bonjour")); // Doit afficher `["Bonjour", "Bonjour"]`
