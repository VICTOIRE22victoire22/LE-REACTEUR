/*
  Description :
  Creates an object composed of the picked object properties.

  Arguments :
  1) The source object.
  2) The property paths to pick.

  Returns :
  The new object.
*/

// Début de votre code
const pick = {
  a : 1,
  b : 2,
  c : 3 };

const array = ["a", "c"]; 

// Fin de votre code

console.log(pick({ a: 1, b: "2", c: 3 }, ["a", "c"])); // Doit afficher { a: 1, c: 3 }