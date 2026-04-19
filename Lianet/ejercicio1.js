"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline");
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
var num;
var tamaño;
var secreto;
var intentos = 0;
function ElegirDificultad() {
    rl.question("elige del 1 al 3 un nivel de dificultad donde baja:1-50, media:1-100, alta:1-500?", function (dif) {
        var dif1 = parseInt(dif, 10);
        if (dif1 === 1) {
            tamaño = 50,
                console.log("dificultad baja");
        }
        else if (dif1 === 2) {
            tamaño = 100,
                console.log("dificultad media");
        }
        else if (dif1 === 3) {
            tamaño = 500,
                console.log("dificultad alta");
        }
        else {
            console.log("n\u00FAmero fuera de rango");
            return ElegirDificultad();
        }
        secreto = Math.floor(Math.random() * tamaño + 1);
        InsertarIntento();
    });
}
function InsertarIntento() {
    while (intentos <= 10) {
        rl.question("Introduce un número?", function (num) {
            var num1 = parseInt(num, 10);
            if (num1 < 1 || num1 > tamaño) {
                console.log("fuera de rango");
                InsertarIntento();
            }
            else {
                intentos++;
                if (num1 > secreto) {
                    console.log("es mayor"), InsertarIntento();
                }
                else if (num1 < secreto) {
                    console.log("es menor "), InsertarIntento();
                }
                else if (num1 === secreto) {
                    console.log("Encontraste el n\u00FAmero secreto en ".concat(intentos, " intentos"));
                    rl.close();
                    return;
                }
            }
        });
        return;
    }
    console.log("ha exedido el n\u00FAmero de intentos permitidos el n\u00FAmero a adivinar era ".concat(secreto));
    rl.close();
}
ElegirDificultad();
