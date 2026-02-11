const tab = [3, 2, 17, 5, 29];

tab.sort((a, b) => {
  return b - a;
});

console.log(tab); // [ 29, 17, 5, 3, 2 ]

const fruits = ["Cerise", "banane", "poire"];
fruits.sort();

console.log(fruits);
