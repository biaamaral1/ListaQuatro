/*1-Leia um valor inteiro X (1 <= X <= 1000). Em seguida mostre os ímpares de 1 até X, um valor por linha, inclusive o
X, se for o caso.*/

const teclado = require('prompt-sync')();
let x: number = 0;
x = parseInt(teclado("digite um valor inteiro entre 1 e 1000:"));
let i: number = 0;

if(x >= 1 || x <=1000) {
    for (i =1; i <= x; i++) {
        if (i % 2 !== 0) {
            console.log(i;)
        }
    }
}

else (
    console.log("valor fora do intervalo ")