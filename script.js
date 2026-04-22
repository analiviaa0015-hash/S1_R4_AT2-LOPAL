let valor = Number(prompt("Escreva o valor de sua compra..."));
let desconto;
let cashback;
let result;

if (isNaN(valor)) {
    alert(`Isso não é um número!`);
} else if (valor >= 150) {
    desconto = valor * 0.02;
    result = valor - desconto;
    alert(`O valor final é ${result} com desconto de ${desconto}`);
} else {
    cashback = valor * 0.02;
    alert(`O valor total é ${valor} e você terá ${cashback} de cashback`);
}
