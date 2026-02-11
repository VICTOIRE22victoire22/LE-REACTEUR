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
const pick = (sourceObj, keys) => {
  // créer un nouvel objet
  const result = {};

  // créer un tableau des clefs de l'objet source
  const sourceKeys = Object.keys(sourceObj);
  //   console.log(sourceKeys); // [ 'a', 'b', 'c' ]
  // parcourir le tableau keys
  for (let i = 0; i < keys.length; i++) {
    // console.log(keys[i]); // affiche a puis c
    // si l'élément à l'index i (keys[i]) est présent dans le tableau de clef de l'objet source
    if (sourceKeys.includes(keys[i]) === true) {
      // ou if (sourceKeys.indexOf(keys[i]) !== -1) {
      // alors on crée une propriété correspondante dans le nouvel objet
      result[keys[i]] = sourceObj[keys[i]];
    }
  }

  // retourner l'objet ainsi formé
  return result;
};
// Fin de votre code

console.log(pick({ a: 1, b: "2", c: 3, e: 7, h: 9 }, ["a", "c", "h"])); // Doit afficher { a: 1, c: 3 }
