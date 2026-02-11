// pour vérifier qu'une valeur n'est pas falsy :
let value = 3;
if (
  value !== false &&
  value !== NaN &&
  value !== null &&
  value !== undefined &&
  value !== "" &&
  value !== 0
) {
}

// la condition suivante SIGNIFIE EXACTEMENT LA MEME CHOSE :
if (value) {
  // si value "existe" (est truthy)
}

// pour vérifier qu'une valeur est falsy :
if (
  value === NaN ||
  value === 0 ||
  value === undefined ||
  value === "" ||
  value === null ||
  value === false
) {
}
// la condition suivante SIGNIFIE EXACTEMENT LA MEME CHOSE :
if (!value) {
  // si value est falsy
}
