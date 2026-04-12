import * as readline from "readline";

let secret = 0;
let tamaño: string;

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});


let count = 0;
function realizar_intentos(size: string){
    rl.question(`Ingrese un número del 1 al ${size} `, (numero)=>{
        let number = parseInt(numero, 10);
        let lenght = parseInt(size,10);
            if (number > lenght || number < 1){
                console.log("Numero Invalido")
                realizar_intentos(tamaño);
            }
            else if(number > secret){
                console.log("mayor")
                realizar_intentos(tamaño);
                count++;
            }
            else if(number < secret){
                console.log("menor")
                realizar_intentos(tamaño);
                count++;
            }
            else{
                console.log(`Felicidades ha encontrado el número, numeros de intentos ${count}`);
                rl.close();
            }      
    })
} 

rl.question("Seleccione una dificultad (baja,media,alta), dificultad baja: 1-50, difucultad media:  1-100, dificultad alta: 1-500 ", (dificultad)=>{
    if (dificultad === "baja"){
        secret = Math.floor(Math.random()*50)+1;
        tamaño = "50"
        realizar_intentos(tamaño);
    }

    else if (dificultad ==="media"){
        secret = Math.floor(Math.random()*100)+1;
        tamaño = "100"
        realizar_intentos(tamaño);    
    }

    else if (dificultad ==="alta"){
        secret = Math.floor(Math.random()*500)+1;
        tamaño = "500"
        realizar_intentos(tamaño);
    }
    else{
        console.log("Dato Inválido")
    }
})   