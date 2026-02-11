const factorial = (num) => {
  let total = 1; // ici on commence à 1 car une multiplication par 0 donne toujours 0
  for (let i = 2; i <= num; i++) {
    total = total * i;
  }
  return total;
};

console.log(factorial(1));
