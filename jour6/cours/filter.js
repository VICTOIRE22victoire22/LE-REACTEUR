const teachers = [
  "Xavier",
  "Farid",
  "Sofiane",
  "Alexis",
  "Pierre",
  "Brice",
  "Sarah",
  "Corinne",
  "Tom",
  "Gwendoline",
  "Lucas",
];

const filter = (tab, func) => {
  const newTab = [];
  for (let i = 0; i < tab.length; i++) {
    if (func(tab[i])) {
      newTab.push(tab[i]);
    }
  }
  return newTab;
};

console.log(
  filter(teachers, (element) => {
    return element.length <= 5;
  }),
);
// [ 'Farid', 'Brice', 'Sarah', 'Tom', 'Lucas' ]
console.log(
  filter(teachers, (element) => {
    return element.length > 6;
  }),
);
// [ 'Sofiane', 'Corinne', 'Gwendoline' ]
