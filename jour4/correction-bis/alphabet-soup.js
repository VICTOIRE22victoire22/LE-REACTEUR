// const alphabetSoup = (str) => str.split("").sort().join("");

const alphabetSoup = (str) => {
  // on transforme la chaine de caractères en tablmeaux de lettres
  const lettersTab = str.split("");
  //   console.log(lettersTab); // [ 'h', 'e', 'l', 'l', 'o' ]
  // on trie le tableau
  lettersTab.sort();
  //   console.log(lettersTab); // [ 'e', 'h', 'l', 'l', 'o' ]
  // puis on retourne le tout retransformé en chaine de caractères
  return lettersTab.join("");
};

console.log(alphabetSoup("hello")); // Affichera "ehllo"
console.log(alphabetSoup("thereactor")); // Affichera "aceehorrtt"
console.log(alphabetSoup("hooplah")); // Affichera "ahhloop"
