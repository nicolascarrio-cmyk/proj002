// Solicita o valor do pedido
let valorPedido = parseFloat(prompt("Digite o valor do pedido: R$"));

if (isNaN(valorPedido) || valorPedido <= 0) {
    alert("Valor inválido!");
} else {

    let mensagem = "";
    let valorFinal = valorPedido;

    if (valorPedido > 50) {
        let fidelidade = prompt("Você possui Cartão Fidelidade? (sim/não)");

        if (fidelidade.toLowerCase() === "sim") {
            // Aplica desconto de 10%
            valorFinal = valorPedido * 0.90;
            mensagem = "Desconto de 10% aplicado!";
        } else {
            // Ganha cookie
            mensagem = "Você ganhou um Cookie de brinde! 🍪";
        }
    } else {
        mensagem = "Pedido abaixo de R$ 50,00 - sem benefícios.";
    }

    // Exibe resultado final
    alert(
        `Valor final: R$ ${valorFinal.toFixed(2)}\n` +
        `${mensagem}`
    );
}