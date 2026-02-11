const email = "nono@lereacteur.io";
let valid = false;

// début de votre code
// tout, d'abord, parcourons notre chaine de caractères :
let index = 0;
while (index < email.length) {
  //   email[index]; // designe chaque lettre les unes après les autres
  // si  email[index] est un "@",
  if (email[index] === "@") {
    // alors email contient un "@", et donc, on peut passer valid à true !
    valid = true;
  }
  index++;
}
// fin de votre code

console.log(valid);
