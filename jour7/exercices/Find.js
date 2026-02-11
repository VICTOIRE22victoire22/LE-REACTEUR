/*
  Description :
  Iterates over elements of collection, returning the first element predicate returns truthy for. The predicate is invoked with one argument: value.

  Arguments :
  1) The collection to inspect.
  2) The function invoked per iteration.

  Returns :
  The matched element, else null.
*/

///////////////////////////////////       Traduction :       //////////////////////////////////
// Description :
// // Parcourt les éléments d’une collection et retourne le premier élément pour lequel le prédicat renvoie une valeur vraie.
// // La fonction de test (prédicat) est appelée avec un argument : la valeur.

// Arguments :

// La collection à parcourir.

// La fonction appelée à chaque itération.

// Retour :
// Retourne l’élément correspondant, sinon null.

// Début de votre code
const find = (users, callback) => {
  return users, callback;
}
// Fin de votre code

const users = [
  { user: "barney", age: 36, active: true },
  { user: "fred", age: 40, active: false },
  { user: "pebbles", age: 1, active: true }
];

const callback = value => {
  if (value.age < 40) {
    return true;
  } else {
    return false;
  }
};

console.log(find(users, callback)); // Doit afficher { user: 'barney', age: 36, active: true}


console.log(
  find(users, value => {
    if (value.age > 50) {
      return true;
    } else {
      return false;
    }
  })
);
// Doit afficher null