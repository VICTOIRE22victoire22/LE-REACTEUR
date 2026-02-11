const sayHello = () => {
  console.log("Hello");
};

const sayGoodBye = () => {
  console.log("Good bye");
};

const welcome = (func) => {
  // la fonction func sera remplacée par la fonction transmise en argument

  func(); // et donc la fonction transmise en argument sera déclenchée ici
};

// ici on transmet la fonction sayHello en argument
welcome(sayHello);
welcome(sayGoodBye);

// console.log(sayHello); // [Function: sayHello]
// console.log(sayHello()); // undefined
