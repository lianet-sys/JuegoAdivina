"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline");
var secret = 0;
var tamaño;
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
var count = 0;
function realizar_intentos(size) {
    rl.question("Ingrese un n\u00FAmero del 1 al ".concat(size, " "), function (numero) {
        var number = parseInt(numero, 10);
        var lenght = parseInt(size, 10);
        if (number > lenght || number < 1) {
            console.log("Numero Invalido");
            realizar_intentos(tamaño);
        }
        else if (number > secret) {
            console.log("mayor");
            realizar_intentos(tamaño);
            count++;
        }
        else if (number < secret) {
            console.log("menor");
            realizar_intentos(tamaño);
            count++;
        }
        else {
            console.log("Felicidades ha encontrado el n\u00FAmero, numeros de intentos ".concat(count));
            rl.close();
        }
    });
}
rl.question("Seleccione una dificultad (baja,media,alta), dificultad baja: 1-50, difucultad media:  1-100, dificultad alta: 1-500 ", function (dificultad) {
    if (dificultad === "baja") {
        secret = Math.floor(Math.random() * 50) + 1;
        tamaño = "50";
        realizar_intentos(tamaño);
    }
    else if (dificultad === "media") {
        secret = Math.floor(Math.random() * 100) + 1;
        tamaño = "100";
        realizar_intentos(tamaño);
    }
    else if (dificultad === "alta") {
        secret = Math.floor(Math.random() * 500) + 1;
        tamaño = "500";
        realizar_intentos(tamaño);
    }
    else {
        console.log("Dato Inválido");
    }
});
