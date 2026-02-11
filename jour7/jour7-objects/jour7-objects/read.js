const user = {
  name: "Alexis",
  professionnalNumber: "0167543245",
  personalNumber: "0108090706",
  age: 39,
  address: { street: "rue de Paris", number: 5, zipCode: 75001 },
  skills: ["JavaScript", "ReactJS", "ReactNative", "SQL", "HTML", "CSS"],
  isAdmin: true,
  hobbies: "Videos Games",
  "date of birth": "15/11/86",
  languages: ["French", "English", "Spanish", "Japanese"],
};

// POur récupérer une info dans notre objet, nous avons accès aux 3 méthodes (ou notations):
// 1 :
console.log(user.skills[2].charAt(0)); // R
console.log(user.skills[2][0]); // R

// 2 :
console.log(user["date of birth"]); // ici la notation [""] est oblighatoire car il y a des espaces dans le nom de la clef

// 3 :
const keyOne = "address";
const keyTwo = "number";

console.log(user["keyOne"]); // undefined
if (user["keyOne"]) {
  // condition permettant d'éviter l'erreur
  console.log(user["keyOne"][keyTwo]); // déclenchera une erreur : Cannot read properties of undefined (reading "number")
}
