const user = {
  name: "Alexis",
  skills: ["JavaScript", "ReactJS", "ReactNative", "SQL", "HTML", "CSS"],
  isAdmin: true,
};

// console.log(user.length); // undefined

// OBJECT.KEYS

// la methode Object.keys vous retournera un tableau contenant toutes les clefs de l'objet :
// console.log(Object.keys(user)); // [ 'name', 'skills', 'isAdmin' ]
const keys = Object.keys(user);

for (let i = 0; i < keys.length; i++) {
  //   console.log(keys[i]); // affiche les clefs de l'objet les unes après les autres
  const currentKey = keys[i];
  console.log(user[currentKey]); // affiche les valeurs successivement : Alexis, puis le tableau de skills puis true
}

// OBJECT.VALUES

// Object.values() vous retournera un tableau contenant toutes les valeurs de l'objet :
console.log(Object.values(user)); // [ 'Alexis', [ 'JavaScript', 'ReactJS', 'ReactNative', 'SQL', 'HTML', 'CSS' ], true ];

// OBJECT.ENTRIES

// methode qui vous retournera un tableau, contenant des tableaux, dans chacun desquels le premier element sera la clef, et le deuxième element sera la valeur associé à cette clef :

console.log(Object.entries(user));
// [
//   [ 'name', 'Alexis' ],
//   [
//     'skills',
//     [ 'JavaScript', 'ReactJS', 'ReactNative', 'SQL', 'HTML', 'CSS' ]
//   ],
//   [ 'isAdmin', true ]
// ]
