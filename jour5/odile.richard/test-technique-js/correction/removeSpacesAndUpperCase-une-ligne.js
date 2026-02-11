const str = "Hello, world! How are you?";

const removeSpacesAndUpperCase = (string) => {
  return string.split(" ").join("").toUpperCase();
};

console.log(removeSpacesAndUpperCase(str)); // Résultat attendu : "HELLO,WORLD!HOWAREYOU?"