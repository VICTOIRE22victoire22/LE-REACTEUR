const abs = num => {
  // Vérification que le paramètre est un entier
  if (!Number.isInteger(num)) {
    console.error('Le paramètre doit être un entier');
    return null;
  }
  // Retourne la valeur absolue de num
  return num >= 0 ? num : -num;
};

const powerFunc = (num, power) => {
  // Vérification que les deux paramètres sont présents
  if (num === undefined || power === undefined) {
    console.error('Les deux paramètres doivent être fournis');
    return null;
  }

  // Vérification que les deux paramètres sont des entiers
  if (!Number.isInteger(num) || !Number.isInteger(power)) {
    console.error('Les deux paramètres doivent être des entiers');
    return null;
  }

  // Initialisation de la variable total à 1
  // Cette variable sera utilisée pour accumuler le résultat de la puissance
  let total = 1;

  // Obtenir la valeur absolue de power
  const newValue = abs(power);

  // Si abs retourne null (paramètre non valide), sortir de la fonction
  if (newValue === null) {
    return null;
  }

  // Calculer la puissance en multipliant num par lui-même newValue fois
  for (let i = 0; i < newValue; i++) {
    total *= num;
  }

  // Si power est positif ou nul, retourner total, sinon retourner 1/total
  return power >= 0 ? total : 1 / total;
};

// Tests des différentes situations
console.log(powerFunc(4, -2)); // 0.0625, car 4^-2 = 1/16
console.log(powerFunc(3, 3));  // 27, car 3^3 = 27
console.log(powerFunc(2, 0));  // 1, car 2^0 = 1
console.log(powerFunc(2.5, 2)); // null, car 2.5 n'est pas un entier
console.log(powerFunc(2, 'a')); // null, car 'a' n'est pas un entier
console.log(powerFunc(2)); // null, car un des paramètres est manquant