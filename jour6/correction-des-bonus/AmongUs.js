const suspects = {
  Blue: ["Yellow", "Purple"],
  Red: ["Pink", "Black", "Purple"],
  Green: ["Brown", "Yellow"]
};

const murdered = ["Purple", "Pink"];

const amongUs = (suspects, murdered) => {
  const suspectsKeys = Object.keys(suspects);
  let cntDead = 0;

  for (let i = 0; i < suspectsKeys.length; i++) {
    const suspectKey = suspectsKeys[i];
    const suspectValues = suspects[suspectsKeys[i]];

    for (let j = 0; j < suspectValues.length; j++) {
      if (murdered.indexOf(suspectValues[j]) !== -1) {
        cntDead++;
      }
    }

    if (cntDead === murdered.length) {
      return suspectKey;
    }

    cntDead = 0;
  }
};

console.log(amongUs(suspects, murdered)); // Must returns "Red"


/* SEXY SOLUTION
const amongUs = (suspectInfo, murdered) => {
  return Object.keys(suspectInfo).find((x) =>
    murdered.every((y) => suspectInfo[x].includes(y))
  );
};
*/
```