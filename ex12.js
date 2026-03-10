/*
maior valor
menor valor
média
quantidade de números maiores que 10
*/

let valores = [12, 7, 25, 3, 18, 10, 2, 30];

let maior = valores[0];
let menor = valores[0];
let soma = 0;
let maioresQue10 = 0;

for (let i = 0; i < valores.length; i++) {

    if (valores[i] > maior) {
        maior = valores[i];
    }

    if (valores[i] < menor) {
        menor = valores[i];
    }

    soma += valores[i];

    if (valores[i] > 10) {
        maioresQue10++;
    }
}

let media = soma / valores.length;

console.log(maior);
console.log(menor);
console.log(media);
console.log(maioresQue10);