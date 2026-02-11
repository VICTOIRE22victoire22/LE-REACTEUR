/*
  Description :
  Invokes the iteratee n times, returning an array of the results of each invocation.

  Arguments :
  1) The number of times to invoke iteratee.
  2) The function invoked per iteration.
  
  Returns :
  The array of results.
*/

// Début de votre code
const times = (num, func) => {
  const result = [];

  // il faut que la boucle se déclenche même si func est undefined, la condition sera donc dans la boucle
  for (let i = 1; i <= num; i++) {
    // autant de fois que num :
    if (typeof func === "function") {
      result.push(func());
    } else {
      result.push(undefined);
    }
  }
  return result;
};
// Fin de votre code

const getRandomInteger = () => {
  return Math.round(Math.random() * 100);
};

console.log(times(5, getRandomInteger)); // Doit afficher un tableau contenant 5 valeurs aléatoires `[64, 70, 29, 10, 23]`

console.log(times(2, getRandomInteger)); // Doit afficher un tableau contenant 2 valeurs aléatoires `[13, 51]`

console.log(times(4)); // Doit afficher `[undefined, undefined, undefined, undefined]`

console.log(times("Hello", getRandomInteger)); // Doit afficher `[]`

console.log(times(null, getRandomInteger)); // Doit afficher `[]`
