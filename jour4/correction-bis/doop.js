const doop = (array) => {
  if (array.length !== 3) {
    return "ERROR";
  }
  let total;
  const num1 = array[0];
  const operator = array[1];
  const num2 = array[2];
  if (
    !Number.isInteger(num1) ||
    !Number.isInteger(num2) ||
    typeof operator !== "string" ||
    operator.length !== 1
  ) {
    return "ERROR";
  }
  switch (operator) {
    case "+":
      total = num1 + num2;
      break;
    case "*":
      total = num1 * num2;
      break;
    case "-":
      total = num1 - num2;
      break;
    case "/":
      total = num1 / num2;
      break;
    default:
      return "ERROR";
  }

  return total;
};

console.log(doop([5, "+", 4])); // Affichera : 9
console.log(doop([9, "*", 2])); // Affichera : 18
console.log(doop([11, "-", 4])); // Affichera : 7
console.log(doop([-1, "*", 4])); // Affichera : -4
console.log(doop([10.1, "-", 2])); // Affichera : ERROR
console.log(doop([8])); // Affichera : ERROR
