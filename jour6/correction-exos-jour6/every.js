/*
  Description :
  Checks if predicate returns truthy for all elements of collection. Iteration is stopped once predicate returns falsey. The predicate is invoked with one argument: value.

  Arguments :
  1) The collection to iterate over.
  2) The function invoked per iteration.
  
  Returns :
  Returns true if all elements pass the predicate check, else false.
*/

// Début de votre code
const every = (arr, func) => {
  if (typeof func !== "function" || !Array.isArray(arr)) {
    return false;
  }
  for (let i = 0; i < arr.length; i++) {
    // on appelle func avec comme argument chaque élément du tableau
    // cad l'élément à l'index i
    if (func(arr[i]) === false) {
      return false;
    }
  }
  // étant donné que si un élément est inférieur à 10, la boucle s'arrête
  // SI la boucle va à son terme, alors c'est que tous les éléments sont supérieurs ou égaux à 10

  return true;
};
// Fin de votre code

const isLargerThanTen = (element) => {
  if (element >= 10) {
    return true;
  } else {
    return false;
  }
};

console.log(every([10, 20, 30], isLargerThanTen)); // Doit afficher `true`

console.log(every([10, 8, 20], isLargerThanTen)); // Doit afficher `false`

console.log(every([4, 13, 5])); // Doit afficher `false`

console.log(every(null, isLargerThanTen)); // Doit afficher `false`
