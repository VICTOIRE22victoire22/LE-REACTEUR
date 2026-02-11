const obj = {};

const tab = ["Alexis", "Tom"];
const tab2 = [34, 78, 89];

// const user = ["Alexis", "rue de Paris", "0108090706", "0607080908", "0167543245", "rue de Dunkerque"];

// un objet est composé de propriétés (aussi appelées attributs), qui s'organisent en paires : clef / valeur
// les paires clef/valeur sont séparées par ","
// les clefs, sont séparées des valeurs par des ":"

const user = {
  name: "Alexis",
  professionnalNumber: "0167543245",
  personalNumber: "0108090706",
  age: 39,
  address: {
    street: "rue de Paris",
    number: 5,
    zipCode: 75001,
  },
  skills: ["JavaScript", "ReactJS", "ReactNative", "SQL", "HTML", "CSS"],
  isAdmin: true,
};
