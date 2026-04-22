let numUm = parseInt(prompt("Digite um número inteiro"));

if (isNaN(numUm)) {
    alert("Você não digitou um número");
} else {
    if (numUm % 2 == 0) {
        alert(`${numUm} Esse número é par `);
    } else {
        alert(`${numUm} Esse número é ímpar`);
    }
}