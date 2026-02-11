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
  const result = {};
  const tabKeys = Object.keys(sourceObj);
  //   console.log(tabKeys); // [ 'a', 'b', 'c' ]
  for (let i = 0; i < tabKeys.length; i++) {
    // console.log(tabKeys[i]);
    for (let j = 0; j < keys.length; j++) {
      if (tabKeys[i] === keys[j]) {
        // je crée la clef dans l'objet
        result[tabKeys[i]] = sourceObj[keys[j]];
      }
    }
  }
  return result;
};
// Fin de votre code

console.log(pick({ a: 1, b: "2", c: 3, e: 7, h: 9 }, ["a", "c", "e"])); // Doit afficher { a: 1, c: 3 }
