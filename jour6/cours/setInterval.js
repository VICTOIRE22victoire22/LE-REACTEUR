let counter = 0;
let countdown = setInterval(() => {
  if (counter < 10) {
    console.log(counter);
    counter++;
  } else {
    // pour stopper setInterval, il faut utiliser clearInterval :
    clearInterval(countdown);
  }
}, 1000);
