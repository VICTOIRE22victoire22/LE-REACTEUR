const str = "le reacteur c'est super !";
let counter = 0; // stocke le nombre de e

// début de votre code
for (let i = 0; i < str.length; i++) {
  // afficher à chaque tour la lettre qui a pour index "i" :
  //   console.log(str[i]);
  // si la lettre à l'index i est un "e" :
  if (str[i] === "e") {
    // on ajoute 1 au counter :
    counter = counter + 1;
  }
}

// fin de votre code

console.log(counter);
