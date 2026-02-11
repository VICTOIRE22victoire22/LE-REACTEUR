const powerFunc = (num, power) => {
  if (typeof num !== "number" || typeof power !== "number") {
    return null;
  }
  if (Number.isInteger(num) !== true || Number.isInteger(power) !== true) {
    return null;
  }
  if (power === 0) {
    return 1;
  }
  let result = 1;
  // on va avoir besoin d'une boucle pour multiplier l'entier autant de fois que power
  for (let i = 1; i <= Math.abs(power); i++) {
    result = result * num;
  }
  // une fois les multiplications terminées, on détermine :
  // si power est positif, on retourne le résultat tel quel :
  if (power > 0) {
    return result;
  }
  // sinon on retourne l'inverse de ce résultat (1 / result) :
  else {
    return 1 / result;
  }
};

console.log(powerFunc(4, -4));
