//Exercício 1 — Números de 1 a N
//Peça um número e mostre todos os números de 1 até ele.

let numero = Number(prompt("Digite um Número (Atv1)"));
for(let i= 0; i<= numero; i++){
    console.log(i)
}


//Exercício 2 — Soma dos N primeiros números
//Peça um número e mostre a soma de 1 até ele.

numero = Number(prompt("Digite um Número (Atv2)"));
console.log("Atividade 2")

for(let i= 0; i<= numero; i++){
    console.log(i + numero)
}


//Exercício 3 — Números pares até N
//Peça um número e exiba apenas os pares até ele.

numero = Number(prompt("Digite um Número (Atv3)"));
console.log("Atividade 3")

for(let i= 0; i<= numero; i++){
        if (i % 2 === 0) { 
        console.log(i);
    }
}

//Exercício 4 — Tabuada
//Peça um número e mostre sua tabuada de 1 a 10.

numero = Number(prompt("Digite um Número (Atv4)"));
console.log("Atividade 4")

for(let i= 0; i<= 10; i++){
        console.log(i*numero);
}

//Exercício 5 — Média de 5 números
//Peça 5 números e calcule a média.

numero = Number(prompt("Digite um Número (Atv5)"));
let num2 = Number(prompt("Digite 0 2° Número (Atv5)"));
let num3 = Number(prompt("Digite 0 3° Número (Atv5)"));
let num4 = Number(prompt("Digite 0 4° Número (Atv5)"));
let num5 = Number(prompt("Digite 0 5° Número (Atv5)"));
console.log("Atividade 4")

for(let i= 0; i<= 10; i++){
    let media = (numero + num2+ num3+ num4+ num5)/5
        console.log("A média é:" + media);
}


//Exercício 6 — Contagem regressiva
//Peça um número e faça uma contagem regressiva até 1.

numero = Number(prompt("Digite um Numero (Atv6)"))
console.log("Atividade 6")
for (let i = numero; i >= 1; i--) {
    console.log(i);
}

//Exercício 7 — Fatorial
//Peça um número e calcule o fatorial dele.
numero = parseInt(prompt("Digite um número:"));

let fatorial = 1;

for (let i = 1; i <= numero; i++) {
    fatorial *= i;
}

console.log("O fatorial de " + numero + " é " + fatorial);

//Exercício 8 — Números ímpares em intervalo
//Peça dois números e mostre todos os ímpares entre eles.

// Pede dois números ao usuário
num1 = parseInt(prompt("Digite o primeiro número:"));
num2 = parseInt(prompt("Digite o segundo número:"));

if (num1 > num2) {
    let temp = num1;
    num1 = num2;
    num2 = temp;
}

for (let i = num1 + 1; i < num2; i++) {
    if (i % 2 !== 0) { 
        console.log(i);
    }
}


//Exercício 9 — Maior número
//Peça 5 números e mostre o maior deles.
let maior = 0;

for (let i = 1; i <= 5; i++) {
    let numero = Number(prompt("Digite o " + i + "º número:"));
    
    if (i === 1 || numero > maior) {
        maior = numero;
    }
}
alert("O maior número digitado foi: " + maior);

//Exercício 10 — Sequência de Fibonacci
//Mostre os primeiros N termos da sequência de Fibonacci.

let n = parseInt(prompt("Digite quantos termos da sequência de Fibonacci deseja ver:"));
let a = 0;
let b = 1;

document.write("Sequência de Fibonacci:<br>");

for (let i = 1; i <= n; i++) {
    document.write(a + "<br>");
    let proximo = a + b;
    a = b;
    b = proximo;
}
