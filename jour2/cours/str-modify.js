const str = "Le Reacteur";

// si vous créez une nouvelle chaine de caractères, n'oubliez pas de l'initialiser avec la valeur "" (string vide)
let newStr = "";

for (let i = 0; i < str.length; i++) {
  if (str[i] === "R") {
    newStr = newStr + "X";
  } else {
    newStr = newStr + str[i];
  }
}

console.log(newStr);
