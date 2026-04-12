import * as readline from "readline";

const secret = Math.floor(Math.random()*100)+1;

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
let count =0;
function realizar_intentos(){
    rl.question("Ingrese un número del 1 al 100 ", (numero)=>{
        let number = parseInt(numero, 10);
            if(number > secret){
                console.log("mayor ")
                realizar_intentos();
                count++;
            }
            else if(number < secret){
                console.log("menor")
                realizar_intentos();
                count++;
            }
            else{
                console.log(`Felicidades ha encontrado el número, numeros de intentos ${count}`);
                rl.close();
            }      
})}

realizar_intentos();

