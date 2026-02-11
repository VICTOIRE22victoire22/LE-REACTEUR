const checkNums = (num1, num2) => {
  // si num2 est plus grand que num1
  if (num2 > num1) {
    return "num2 est supérieur à num1";
  }

  //  si num2 est plus petit que num1
  else if (num2 < num1) {
    return "num2 est inférieur à num1";
  }

  //  si num1 et num2 sont égaux
  else {
    return "num1 et num2 sont équivalents";
  }
};

const result = checkNums(32, 32);

console.log("result =>", result);
