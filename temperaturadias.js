const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let temps = [];
let i = 0;

function pedirTemp() {
  rl.question(`Ingresa la temperatura del día ${i + 1}: `, (temp) => {
    temps.push(parseFloat(temp));
    i++;
    if (i < 3) {
      pedirTemp();
    } else {
      let max = Math.max(...temps);
      console.log(`\nLa temperatura más alta fue: ${max}°C`);
      rl.close();
    }
  });
}

pedirTemp();
