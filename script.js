let altura = Number(prompt( "Diga-me sua altura em metros!"));
if (isNaN(altura)) {
    alert ("Você não colocou um número!")
}
if (altura>=1.40) {
    alert (`Você pode entrar no brinquedo!`);
    
} else {
    alert (`Altura insuficiente!`);
    
}
