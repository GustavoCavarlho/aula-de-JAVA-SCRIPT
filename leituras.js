const dados = require("./cliente.json");

console.log(dados)
console.log(typeof(dados))

const clientEmString = JSON.stringify(dados)

console.log(clientEmString);
console.log(typeof(clientEmString));

JSON.parse(clientEmString);

const objetoEmCleiente = JSON.parse(clientEmString);
console.log(objetoEmCleiente);