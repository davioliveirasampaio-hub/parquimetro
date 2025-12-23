class Parquimetro {
    calcular(valor) {
        let tempo = 0;
        let troco = 0;

        if (valor >= 3.00) {
            tempo = 120;
            troco = valor - 3.00;
        } else if (valor >= 1.75) {
            tempo = 60;
            troco = valor - 1.75;
        } else if (valor >= 1.00) {
            tempo = 30;
            troco = valor - 1.00;
        } else {
            return null;
        }

        return {
            tempo: tempo,
            troco: troco
        };
    }
}

const parquimetro = new Parquimetro();

const botao = document.getElementById('botaoCalcular');
const valorInserido = document.getElementById('valorInserido');
const resultado = document.getElementById('resultado');

botao.addEventListener('click', () => {
    const valor = parseFloat(valorInserido.value);
    const resposta = parquimetro.calcular(valor);

    if (resposta === null) {
        resultado.innerText = 'Valor insuficiente para o estacionamento.';
        return;
    }

    resultado.innerText =
        `Tempo de estacionamento: ${resposta.tempo} minutos. Troco: R$ ${resposta.troco.toFixed(2)}`;
});
