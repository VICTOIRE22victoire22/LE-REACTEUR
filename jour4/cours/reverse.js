const str = "Le Reacteur";

// on peut créer un tableau de lettres

const lettersTab = str.split("");
console.log(lettersTab);
// [
//   'L', 'e', ' ', 'R',
//   'e', 'a', 'c', 't',
//   'e', 'u', 'r'
// ]
// on fait un reverse
lettersTab.reverse();

// on reforme une chaine de caractère avec les lettres inversées
const result = lettersTab.join("");

console.log(result); // ruetcaeR eL

// en une ligne :
// const result = str.split("").reverse().join("");
