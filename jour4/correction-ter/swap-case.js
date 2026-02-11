const swapCase = str => {
  let newStr = "";

  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i].toUpperCase()) {
      newStr += str[i].toLowerCase();
    } else {
      newStr += str[i].toUpperCase();
    }
  }

  return newStr;
};

console.log(swapCase("Hello")); // Affichera : "hELLO"
console.log(swapCase("Le Reacteur")); // Affichera : "lE rEACTEUR"