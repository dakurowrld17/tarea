const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let nombres = [];
let i = 0;

function pedirNombre() {
  rl.question(`Ingresa el nombre ${i + 1}: `, (nombre) => {
    nombres.push(nombre);
    i++;
    if (i < 3) {
      pedirNombre();
    } else {
      console.log("\nLos nombres ingresados son:");
      nombres.forEach((n, idx) => console.log(`${idx + 1}. ${n}`));
      rl.close();
    }
  });
}

pedirNombre();