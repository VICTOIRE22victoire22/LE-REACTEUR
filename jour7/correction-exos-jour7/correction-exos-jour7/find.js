/*
  Description :
  Iterates over elements of collection, returning the first element predicate returns truthy for. The predicate is invoked with one argument: value.

  Arguments :
  1) The collection to inspect.
  2) The function invoked per iteration.

  Returns :
  The matched element, else null.
*/

// Début de votre code
const find = (tabUsers, func) => {
  // on parcourt le tableau d'utilisateurs :
  for (let i = 0; i < tabUsers.length; i++) {
    // console.log(tabUsers[i]); // { user: 'barney', age: 36, active: true }
    const currentUser = tabUsers[i];
    // on envoi l'utilisateur (donc l'objet) en argument de la callback :
    if (func(currentUser) === true) {
      return currentUser;
    }
  }
  // si la boucle se termine, alors cela veut qu'aucun utilisateur n'a rempli la condition car aucun return n'a été déclenché
  // on peut donc APRES la boucle, faire un `return null` :
  return null;
};
// Fin de votre code

const users = [
  { user: "barney", age: 136, active: true },
  { user: "fred", age: 140, active: false },
  { user: "pebbles", age: 111, active: true },
];

const callback = (value) => {
  if (value.age < 40) {
    return true;
  } else {
    return false;
  }
};

console.log(find(users, callback)); // Doit afficher { user: 'barney', age: 36, active: true}

console.log(
  find(users, (value) => {
    if (value.age > 50) {
      return true;
    } else {
      return false;
    }
  }),
);
// Doit afficher null
