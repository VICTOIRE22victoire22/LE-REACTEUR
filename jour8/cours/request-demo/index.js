const axios = require("axios");

let data;

axios
  .get("https://countriesnow.space/api/v0.1/countries/capital")
  .then((response) => {
    data = response.data;
    // ⚠ avec axios, on va TOUJOURS chercher à récupérer la clef (ou propriété) "data" !
    // console.log(response.data);
  })
  .catch((error) => {
    console.log("DANS LE CATCH");
    console.log(error.message);
  });

console.log(data);
