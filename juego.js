"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline");
var secret = Math.floor(Math.random() * 100) + 1;
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
var count = 0;
function realizar_intentos() {
    rl.question("Ingrese un número del 1 al 100 ", function (numero) {
        var number = parseInt(numero, 10);
        if (number > secret) {
            console.log("mayor ");
            realizar_intentos();
            count++;
        }
        else if (number < secret) {
            console.log("menor");
            realizar_intentos();
            count++;
        }
        else {
            console.log("Felicidades ha encontrado el n\u00FAmero, numeros de intentos ".concat(count));
            rl.close();
        }
    });
}
realizar_intentos();
