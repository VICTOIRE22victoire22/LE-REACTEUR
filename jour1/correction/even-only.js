const limit = 20;

// début de votre code
// faire une boucle qui va de 1 à 20
for (let i = 2; i <= limit; i++) {
  // si i est pair
  let even = i % 2;
  if (even === 0) {
    // alors on l'affiche
    console.log(i);
  }
}
// fin de votre code
