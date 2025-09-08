function exibirResultado(sorteados){
    let elementoResultado = document.getElementById('resultado');
    elementoResultado.innerHTML = '<label class="texto__paragrafo">Números sorteados: ' + sorteados.join(', ') + '</label>';
}

function obterNumeroAleatorio(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function alterarEstadoBotoesReiniciar() {
    let botao = document.getElementById('btn-reiniciar');
        if (botao.classList.contains('container__botao-desabilitado')) {
                botao.classList.remove('container__botao-desabilitado');
                botao.classList.add('container__botao');
        } else {
                botao.classList.remove('container__botao');
                botao.classList.add('container__botao-desabilitado');
        }

}

function alterarEstadoBotoesSortear() {
    let botao = document.getElementById('btn-sortear');
        if (botao.classList.contains('container__botao-desabilitado')) {
                botao.classList.remove('container__botao-desabilitado');
                botao.classList.add('container__botao');
        } else {
                botao.classList.remove('container__botao');
                botao.classList.add('container__botao-desabilitado');
        }
}

function sortear(){
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);

    let sorteados = [];
    let numero;

    for (let i = 0; i < quantidade; i++){
        numero = obterNumeroAleatorio(de, ate);

        while (sorteados.includes(numero)) {
            numero = obterNumeroAleatorio(de, ate);
        } 

        document.getElementById('btn-reiniciar').removeAttribute('disabled');
        document.getElementById('btn-sortear').setAttribute('disabled', true);

        sorteados.push(numero);

        alterarEstadoBotoesSortear(); 
        alterarEstadoBotoesReiniciar();

    }

    exibirResultado(sorteados);

}

function limparCampo() {
    let quantidade = document.querySelector('#quantidade');
    quantidade.value = '';
    let de = document.querySelector('#de');
    de.value = '';
    let ate = document.querySelector('#ate');
    ate.value = '';
}

function reiniciar() {
    limparCampo();
    alterarEstadoBotoesSortear();
    alterarEstadoBotoesReiniciar();
    exibirResultado([]);
    document.getElementById('btn-sortear').removeAttribute('disabled');
    document.getElementById('btn-reiniciar').setAttribute('disabled', true);
}