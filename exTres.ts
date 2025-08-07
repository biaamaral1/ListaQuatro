/*3- Leia 1 valor inteiro N, que representa o número de casos de teste que vem a seguir. Cada caso de teste consiste
de 3 valores reais, cada um deles com uma casa decimal. Apresente a média ponderada para cada um destes
conjuntos de 3 valores, sendo que o primeiro valor tem peso 2, o segundo valor tem peso 3 e o terceiro valor tem
peso 5.*/

const teclado = require('prompt-sync')();
let n: number = 0;
let casos: number = [][] = [];
let media: number = [] = []
let i: number = 0;
n = number(teclado('quantos casos de teste?'));

for (i = 0; || i < n; i++)
{
    let valores: number = [] = []
    valores[0] = number(teclado('digite o primeiro valor:'));
    valores[1] = number(teclado('digite o segundo valor:'));
    valores[2] = number(teclado('digite o segundo valor:'));
    casos.push(valores);
}

media = (casos[i][0] * 2 + casos[i][1] * 3 + casos [i][2] * 5) / 10;
for (let i = 0; i< n; i++) {
    console.log('media: ${media[i]}');
}


