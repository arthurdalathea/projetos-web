const BOTOES = {
    PARENTESES_1: 0,
    PARENTESES_2: 1,
    PORCENTAGEM: 2,
    LIMPAR: 3,

    SETE: 4,
    OITO: 5,
    NOVE: 6,
    DIVISAO: 7,

    QUATRO: 8,
    CINCO: 9,
    SEIS: 10,
    MULTIPLICACAO: 11,

    UM: 12,
    DOIS: 13,
    TRES: 14,
    SUBTRACAO: 15,

    ZERO: 16,
    PONTO: 17,
    IGUAL: 18,
    ADICAO: 19
};

const SIMBOLOS = {
    [BOTOES.PARENTESES_1]: "(",
    [BOTOES.PARENTESES_2]: ")",
    [BOTOES.PORCENTAGEM]: "%",

    [BOTOES.DIVISAO]: "/",
    [BOTOES.MULTIPLICACAO]: "*",
    [BOTOES.SUBTRACAO]: "-",
    [BOTOES.ADICAO]: "+",

    [BOTOES.SETE]: "7",
    [BOTOES.OITO]: "8",
    [BOTOES.NOVE]: "9",
    [BOTOES.QUATRO]: "4",
    [BOTOES.CINCO]: "5",
    [BOTOES.SEIS]: "6",
    [BOTOES.UM]: "1",
    [BOTOES.DOIS]: "2",
    [BOTOES.TRES]: "3",
    [BOTOES.ZERO]: "0",
    [BOTOES.PONTO]: "."
};

const OPERADORES = [BOTOES.ADICAO, BOTOES.SUBTRACAO, BOTOES.MULTIPLICACAO, BOTOES.DIVISAO];
const DIGITOS = [BOTOES.UM, BOTOES.DOIS, BOTOES.TRES, BOTOES.QUATRO, BOTOES.CINCO, BOTOES.SEIS, BOTOES.SETE, BOTOES.OITO, BOTOES.NOVE];
const LIMPAR = [BOTOES.LIMPAR];

const botoesCalculadora = Array.from(document.querySelectorAll("#botoes-calculadora button"));
const divBotoes = document.querySelector("#botoes-calculadora");
const painelResultadoValor = document.querySelector("#painel-resultado-valor");

let expressao = "";

function processarEntrada(indice) {
    if (indice === BOTOES.LIMPAR) {
        expressao = "";
        conteudoPainel = "0";
    } else if (indice === BOTOES.IGUAL) {
        console.log(tokenizarExpressao(expressao));
        expressao = "0";
        return;
    } else if (OPERADORES.includes(indice)) {
        const operadores = ["/", "*", "+", "-"];

        if (expressao.endsWith("-")) return;

        for (const operador of operadores) {
            if ((expressao.endsWith(operador)) && indice !== BOTOES.SUBTRACAO) return;
        }
    }
    
    const simbolo = SIMBOLOS[indice];

    if (simbolo !== undefined) {
        if (OPERADORES.includes(indice)) {
            expressao += " " + simbolo + " ";
        } else {
        expressao += simbolo;
        }
    }
    
    console.log(expressao);
    atualizarPainel(expressao || "0");
}

function tokenizarExpressao(expressao) {
    const expressaoespacada = expressao
        .replaceAll(")", " ) ")
        .replaceAll("(", " ( ");
    const array = expressaoespacada.split(" ");
    let arrayNovo = [];
    
    for (const palavra of array) {
        const numero = parseFloat(palavra);

        if (!Number.isNaN(numero)) {
            arrayNovo.push(numero);
        } else {
            arrayNovo.push(palavra);
        }
    }

    return arrayNovo;
}

function atualizarPainel(conteudo) {
    const expressaoVisual = conteudo
        .replaceAll("*", "\u00D7")
        .replaceAll("/", "\u00F7");

    painelResultadoValor.textContent = expressaoVisual;
}

function registrarBotaoClicado(e) {
    const alvo = e.target.closest("button");

    if (!alvo || !divBotoes.contains(alvo)) return;

    const indice = Array.from(botoesCalculadora).indexOf(alvo);

    processarEntrada(indice);
}

divBotoes.addEventListener("click", registrarBotaoClicado);