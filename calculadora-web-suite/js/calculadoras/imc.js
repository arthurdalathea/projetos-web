const inputAltura = calculadoraIMC.querySelector("#altura-imc");
const inputPeso = calculadoraIMC.querySelector("#peso-imc");
const botaoCalcularIMC = calculadoraIMC.querySelector("#botao-calcular-imc");
const formularioIMC = calculadoraIMC.querySelector("#formulario-imc");
const secaoDadosFormularioIMC = formularioIMC.querySelector("section");
const erroFormularioIMC = formularioIMC.querySelector("#erro-formulario-imc");

const preResultadoIMC = calculadoraIMC.querySelector("#pre-resultado-imc");
const resultadoDefinitivoIMC = calculadoraIMC.querySelector("#resultado-imc-definitivo");

const valorIMCResultado = resultadoDefinitivoIMC.querySelector("#valor-imc");
const indicadorIMCCirculo = resultadoDefinitivoIMC.querySelector("#indicador-imc");
const divIMCStatus = resultadoDefinitivoIMC.querySelector("#resultado-imc-status");
const resultadoIMCClassificacao = divIMCStatus.querySelector("#resultado-imc-classificacao");
const divIMCStatusIcones = resultadoDefinitivoIMC.querySelector("#resultado-imc-icone");
const IMCStatusIcones = Array.from(divIMCStatusIcones.querySelectorAll("svg"));
const resultadoIMCMensagem = resultadoDefinitivoIMC.querySelector("#resultado-imc-mensagem");

const indicadorIMCSeta = document.querySelector("#indicador-imc-seta");

let imc;

/* Função que atualiza a posição do indicador do gráfico do resultado */
function atualizarPosicaoSeta(imc) {
    const faixas = [
        { min: 15, max: 18.5, inicio: 0, fim: 25 },
        { min: 18.5, max: 25, inicio: 25, fim: 50 },
        { min: 25, max: 30, inicio: 50, fim: 75 },
        { min: 30, max: 40, inicio: 75, fim: 100 }
    ];

    let faixa = faixas.find(
        faixa => imc >= faixa.min && imc <= faixa.max
    );

    // Limita os valores às extremidades da escala.
    if (imc < 15) {
        faixa = faixas[0];
    } else if (imc > 40) {
        faixa = faixas[3];
    }

    const imcLimitado = Math.max(faixa.min, Math.min(imc, faixa.max));

    const proporcao = (imcLimitado - faixa.min) / (faixa.max - faixa.min);

    const posicao = faixa.inicio + proporcao * (faixa.fim - faixa.inicio);

    const posicaoLimitada = Math.max(1, Math.min(posicao, 99.5));

    indicadorIMCSeta.style.left = `${posicaoLimitada}%`;
}

/* Função para calcular o IMC */
function calcularIMC(peso, altura) {
    const imc = peso / (altura * altura);
    return Number(imc.toFixed(2));
}

/* Função para mostrar o resultado do IMC */
function mostrarResultadoIMC(imc) {
    preResultadoIMC.classList.add("desaparecer");
    valorIMCResultado.textContent = `${imc}`;
    atualizarPosicaoSeta(imc);

    /* Removendo classes que podem estar nos elementos */
    indicadorIMCCirculo.classList.remove("imc-circulo-cuidado", "imc-circulo-alerta", "imc-circulo-bom");
    divIMCStatus.classList.remove("imc-cor-cuidado-1", "imc-cor-alerta-1", "imc-cor-bom-1");
    divIMCStatusIcones.classList.remove("imc-cor-cuidado-2", "imc-cor-alerta-2", "imc-cor-bom-2");
    
    for (const icone of IMCStatusIcones) {
        icone.classList.add("desaparecer");
        icone.classList.remove("imc-icone-cuidado", "imc-icone-alerta", "imc-icone-bom");
    }
    resultadoIMCClassificacao.textContent = "Classificação";
    resultadoIMCMensagem.textContent = "Descrição do resultado.";

    if (imc < 18.5 || imc >= 30) {
        indicadorIMCCirculo.classList.add("imc-circulo-cuidado");
        divIMCStatus.classList.add("imc-cor-cuidado-1");
        divIMCStatusIcones.classList.add("imc-cor-cuidado-2");
        
        IMCStatusIcones[2].classList.remove("desaparecer");
        IMCStatusIcones[2].classList.add("imc-icone-cuidado");

        resultadoIMCClassificacao.textContent = "Fora da faixa";
        resultadoIMCMensagem.textContent = "Seu resultado está fora da faixa de referência. Uma avaliação profissional pode ajudar a interpretar esse resultado adequadamente.";
    } else if (imc >= 18.5 && imc < 25) {
        indicadorIMCCirculo.classList.add("imc-circulo-bom");
        divIMCStatus.classList.add("imc-cor-bom-1");
        divIMCStatusIcones.classList.add("imc-cor-bom-2");
        
        IMCStatusIcones[0].classList.remove("desaparecer");
        IMCStatusIcones[0].classList.add("imc-icone-bom");

        resultadoIMCClassificacao.textContent = "Saudável";
        resultadoIMCMensagem.textContent = "Seu resultado está dentro da faixa de referência. Lembre-se de que o IMC é apenas um dos indicadores de saúde.";
    } else {
        indicadorIMCCirculo.classList.add("imc-circulo-alerta");
        divIMCStatus.classList.add("imc-cor-alerta-1");
        divIMCStatusIcones.classList.add("imc-cor-alerta-2");
        
        IMCStatusIcones[1].classList.remove("desaparecer");
        IMCStatusIcones[1].classList.add("imc-icone-alerta");

        resultadoIMCClassificacao.textContent = "Atenção";
        resultadoIMCMensagem.textContent = "Seu resultado está acima da faixa de referência. Outros fatores devem ser considerados para compreender melhor o resultado.";
    }

    resultadoDefinitivoIMC.classList.remove("desaparecer");


}

/* Função que pega os dados dos inputs e valida */
function validarFormularioIMC(e) {
    e.preventDefault();

    erroFormularioIMC.classList.add("desaparecer");

    const valorAltura = Number(inputAltura.value.replaceAll(",", "."));
    const valorPeso = Number(inputPeso.value.replaceAll(",", "."));

    inputAltura.value = "";
    inputPeso.value = "";

    if (!valorAltura || !valorPeso) {
        erroFormularioIMC.classList.remove("desaparecer");
        return;
    }

    imc = calcularIMC(valorPeso, valorAltura);

    mostrarResultadoIMC(imc);
}

/* Função para resetar a DIV de exibir o resultado */
function resetarResultado() {
    preResultadoIMC.classList.remove("desaparecer");
    resultadoDefinitivoIMC.classList.add("desaparecer");
}

botaoCalcularIMC.addEventListener("click", validarFormularioIMC);
inputAltura.addEventListener("click", resetarResultado);
inputPeso.addEventListener("click", resetarResultado);


