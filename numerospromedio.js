const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let numeros = [];
let i = 0;

function pedirNumero() {
  rl.question(`Ingresa el número ${i + 1}: `, (num) => {
    numeros.push(parseFloat(num));
    i++;
    if (i < 3) {
      pedirNumero();
    } else {
      let suma = numeros.reduce((a, b) => a + b, 0);
      let promedio = suma / numeros.length;
      console.log(`\nEl promedio es: ${promedio.toFixed(2)}`);
      rl.close();
    }
  });
}

pedirNumero();
