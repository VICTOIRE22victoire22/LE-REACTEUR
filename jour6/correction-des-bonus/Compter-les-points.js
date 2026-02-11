const countingPoints = (arrBob, arrMax) => {
  let bobCount = 0;
  let maxCount = 0;

  for (let i = 0; i < arrBob.length; i++) {
    if (arrBob[i] < arrMax[i]) {
      bobCount++;
    } else if (arrBob[i] > arrMax[i]) {
      maxCount++;
    }
  }
  
  if (bobCount > maxCount) {
    return "Bob";
  } else if (maxCount > bobCount) {
    return "Max";
  } else {
    return "Egalité";
  }
};

console.log(
  countingPoints([55, 63, 72, 31, 90, 345, 87], [32, 67, 88, 31, 103, 81, 83])
); // Affichera `Egalité`

console.log(
  countingPoints(
    [27, 23, 30, 12, 25, 41, 77, 171, 93],
    [42, 31, 74, 19, 26, 41, 56, 57, 48]
  )
); // Affichera `Bob`

console.log(countingPoints([231, 87, 115, 68, 53], [134, 66, 119, 69, 49])); // Affichera `Max`