// Correction ValidEmail

// Avec une boucle :

const email = "nono@lereacteur.io";
let valid = false;

// début de votre code
for (let i = 0; i < email.length; i++) {
  if (email[i] === "@") {
    valid = true;
  }
}
// fin de votre code

console.log(valid);

// En utilisant indexOf() :

const email1 = "nono@lereacteur.io";
let valid1 = false;

// début de votre code
if (email1.indexOf("@") !== -1) {
  valid1 = true;
}
// fin de votre code

console.log(valid1);