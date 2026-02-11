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

// pour créer une nouvelle propriété (paire clef/valeur) dans un objet, il y a 3 notations possibles :

// 1 :
// La notation pointée :
user.hobbies = "Videos Games";
user.hobbies = "Sports"; // écrase la valeur précédente
console.log(user);
// {
//   name: 'Alexis',
//   professionnalNumber: '0167543245',
//   personalNumber: '0108090706',
//   age: 39,
//   address: { street: 'rue de Paris', number: 5, zipCode: 75001 },
//   skills: [ 'JavaScript', 'ReactJS', 'ReactNative', 'SQL', 'HTML', 'CSS' ],
//   isAdmin: true,
//   hobbies: 'Sports'
// }

// 2 :
// La notation qui sert à bosser avec des "animaux" :
user["dateOfBirth"] = "15/11/86";
user["dateOfBirth"] = "01/02/03";
console.log(user);
// {
//   name: 'Alexis',
//   professionnalNumber: '0167543245',
//   personalNumber: '0108090706',
//   age: 39,
//   address: { street: 'rue de Paris', number: 5, zipCode: 75001 },
//   skills: [ 'JavaScript', 'ReactJS', 'ReactNative', 'SQL', 'HTML', 'CSS' ],
//   isAdmin: true,
//   hobbies: 'Sports',
//   dateOfBirth: '01/02/03'
// }

// 3 :
// La notation dite "des clefs dynamiques" :
const key = "languages";
user[key] = ["French", "English", "Spanish", "Japanese"];

// si on voulmait rajouter quelque chose au début du tableau renvoyé par la clef languages, on pourrait faire comme suit :
// user[key].unshift()
// user.languages.unshift()
// user["languages"].unshift()

console.log(user);
// {
//   name: 'Alexis',
//   professionnalNumber: '0167543245',
//   personalNumber: '0108090706',
//   age: 39,
//   address: { street: 'rue de Paris', number: 5, zipCode: 75001 },
//   skills: [ 'JavaScript', 'ReactJS', 'ReactNative', 'SQL', 'HTML', 'CSS' ],
//   isAdmin: true,
//   hobbies: 'Videos Games',
//   dateOfBirth: '15/11/86',
//   languages: [ 'French', 'English', 'Spanish', 'Japanese' ]
// }

// modifier l'adresse :
user.address.street = "rue de la République";
