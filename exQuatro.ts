/* Leia um valor inteiro N. Este valor será a quantidade de valores inteiros
 X que serão lidos em seguida. Mostre quantos destes valores X estão 
 dentro do intervalo [10,20] e quantos estão fora do intervalo, 
 mostrando essas informações conforme exemplo 
 (use a palavra "in" para dentro do intervalo, e "out" para fora do intervalo)*/

const teclado = require(`prompt-sync`)();
let N : number = 0;
N = parseInt(teclado(`Digite o valor de N:`));

let contem: number = 0;
let out: number  = 0;
let x : number = 0;

for (let i = 0; i < N; i++) {
 x = parseInt(teclado(`Digite um numero`));
    if (x >=10 && x<=20){
        contem += 1;
    }
    else{
        out += 1;
    }
}
console.log(contem + `in`);
console.log(out + `out`);








