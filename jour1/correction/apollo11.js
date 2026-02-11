// 1 : faire défiler les chiffres de 0 à 12 dans le terminal
// pour cela on va faire une boucle
// 2 : inverser le défilement : cad aller de 12 à 0
for (let i = 12; i >= 0; i--) {
  // 4 : j'affiche i si il est différent de 7 ET s'il est différent de 8
  if (i !== 7 && i !== 8) {
    console.log(i); // affiche 12, puis 11, puis 10, etc...
  }
  // 3 : afficher "ignition sequence start" après le 9
  if (i === 9) {
    console.log("Ignition sequence start");
  }
}

// 5 : afficher les deux derniers console.log
console.log("All engines running");

console.log("Liftoff! 🚀");
