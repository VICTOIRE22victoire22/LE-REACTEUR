A-*-B
|   |
D-*-C

JavaScript
const box = (width, height) => {
  let str = "";

  for (let i = 1; i <= height; i++) {
    for (let j = 1; j <= width; j++) {
      if (i === 1 && j === 1) {
        str = str + "A";
      } else if (i === 1 && j === width) {
        str = str + "B";
      } else if (i === height && j === 1) {
        str = str + "D";
      } else if (i === height && j === width) {
        str = str + "C";
      } else if ((i === 1 || i === height) && (j === 2 || j === width - 1)) {
        str = str + "-";
      } else if ((i === 2 || i === height - 1) && (j === 1 || j === width)) {
        str = str + "|";
      } else if (
        ((i === 1 || i === height) &&
          j !== 1 &&
          j !== 2 &&
          j !== width - 1 &&
          j !== width) ||
        ((j === 1 || j === width) &&
          i !== 1 &&
          i !== 2 &&
          i !== height - 1 &&
          i !== height)
      ) {
        str = str + "*";
      } else {
        str = str + " ";
      }
    }

    if (i !== height) {
      str = str + "\n";
    }
  }

  return str;
};

console.log(box(5, 3));