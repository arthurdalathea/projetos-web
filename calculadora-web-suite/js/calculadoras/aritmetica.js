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

const OPERADORES = [BOTOES.ADICAO, BOTOES.SUBTRACAO, BOTOES.MULTIPLICACAO, BOTOES.DIVISAO, BOTOES.PORCENTAGEM];
const DIGITOS = [BOTOES.UM, BOTOES.DOIS, BOTOES.TRES, BOTOES.QUATRO, BOTOES.CINCO, BOTOES.SEIS, BOTOES.SETE, BOTOES.OITO, BOTOES.NOVE];
const LIMPAR = [BOTOES.LIMPAR];

const botoesCalculadora = Array.from(document.querySelectorAll("#botoes-calculadora button"));
const divBotoes = document.querySelector("#botoes-calculadora");
const painelResultadoValor = document.querySelector("#painel-resultado-valor");

let expressao = "0";

/* FUNÇÃO QUE CAPTURA O BOTÃO QUE FOI CLICADO PELO USUÁRIO */
function registrarBotaoClicado(e) {
    const alvo = e.target.closest("button");

    if (!alvo || !divBotoes.contains(alvo)) return;

    const indice = Array.from(botoesCalculadora).indexOf(alvo);

    processarEntrada(indice);
}

/* FUNÇÃO PARA PROCESSAR O BOTÃO CLICADO */
function processarEntrada(indice) {
    if (expressao === "Erro") expressao = "0";
    const exprLimpa = expressao.trim();
    const ultimoChar = exprLimpa.slice(-1);

    // 1. Ação de Limpar
    if (indice === BOTOES.LIMPAR) {
        expressao = "0";
        atualizarPainel(expressao);
        return;
    }

    // 2. Ação de Calcular (=)
    if (indice === BOTOES.IGUAL) {
        if (!exprLimpa) return;
        const resultado = calcularExpressao(expressao);
        expressao = String(resultado);
        atualizarPainel(expressao);
        return;
    }

    const simbolo = SIMBOLOS[indice];
    if (simbolo === undefined) return;

    // 3. Tratamento de Operadores (+, -, *, /, %)
    if (OPERADORES.includes(indice)) {
        const ehOperadorAnterior = ["/", "*", "+", "-"].includes(ultimoChar);

        if (simbolo === "%") {
            // Só permite '%' após número ou ')'
            if (!/[\d)]/.test(ultimoChar)) return;
            expressao += "%";
        } 
        else if (indice === BOTOES.SUBTRACAO) {
            // Caso 1: Início da conta (substitui o "0" inicial por "-")
            if (expressao === "0") {
                expressao = "-";
            } 
            // Caso 2: Sinal negativo após '(' ou após operador com espaço (ex: "10 * -" ou "10 - -")
            else if (ultimoChar === "(" || expressao.endsWith(" ")) {
                expressao += "-";
            } 
            // Caso 3: Evita "--" colado (ex: impede "---")
            else if (ultimoChar === "-") {
                return;
            } 
            // Caso 4: Subtração normal após número, ')' ou '%'
            else {
                expressao += " - ";
            }
        } 
        else {
            // Bloqueia +, *, / no início, após '(' ou após outro operador
            if (expressao === "0" || ultimoChar === "(" || ehOperadorAnterior) return;
            expressao += ` ${simbolo} `;
        }
    } 
    // 4. Números, Ponto Decimal e Parênteses
    else {
        // Bloqueia segundo ponto decimal no mesmo número (evita "10.5.2" virar multiplicação)
        if (simbolo === ".") {
            const ultimoNumero = exprLimpa.split(/[+\-*/%()\s]/).pop();
            if (ultimoNumero.includes(".")) return;
            // Se começar com ponto após operador ou no início, adiciona "0."
            if (ultimoNumero === "") {
                expressao = expressao === "0" ? "0." : expressao + "0.";
                atualizarPainel(expressao);
                return;
            }
        }

        // Impede fechar parêntese ')' se não houver '(' aberto ou logo após operador
        if (simbolo === ")") {
            const abertos = (expressao.match(/\(/g) || []).length;
            const fechados = (expressao.match(/\)/g) || []).length;
            if (abertos <= fechados || ["+", "-", "*", "/", "("].includes(ultimoChar)) return;
        }

        // Insere multiplicação visual se digitar número após '%' (ex: "10% * 5")
        if (ultimoChar === "%" && /[\d.]/.test(simbolo)) {
            expressao += ` * ${simbolo === "." ? "0." : simbolo}`;
        } else {
            expressao = expressao === "0" && simbolo !== "." ? simbolo : expressao + simbolo;
        }
    }

    atualizarPainel(expressao || "0");
}

/* FUNÇÃO QUE ATUALIZA O PAINEL DA CALCULADORA */
function atualizarPainel(conteudo) {
    const expressaoVisual = conteudo
        .replaceAll("*", "\u00D7")
        .replaceAll("/", "\u00F7");

    painelResultadoValor.textContent = expressaoVisual;
}

/* FUNÇÃO PARA CONVERTER A EXPRESSÃO MATEMÁTICA EM UM RESULTADO QUANDO SE CLICA NO BOTAO "IGUAL" */
function calcularExpressao(expressao) {
  try {
    const rawTokens = expressao.replace(/\s+/g, '').match(/(\d+\.?\d*|\.\d+|[+\-*/%()])/g);
    if (!rawTokens) return "Erro";

    // Validação rápida: verifica se os parênteses estão balanceados
    let balanceamentoParenteses = 0;
    for (const t of rawTokens) {
      if (t === '(') balanceamentoParenteses++;
      if (t === ')') balanceamentoParenteses--;
      if (balanceamentoParenteses < 0) return "Erro"; // Fechou ')' antes de abrir '('
    }
    if (balanceamentoParenteses !== 0) return "Erro"; // Faltou fechar algum '('

    const tokens = [];
    for (let i = 0; i < rawTokens.length; i++) {
      const token = rawTokens[i];
      const anterior = rawTokens[i - 1];

      // Multiplicação implícita: 2(5), (2)(3), 10%(200)
      if (i > 0) {
        const anteriorEhValor = !isNaN(anterior) || anterior === ')' || anterior === '%';
        const atualEhValorOuAbre = !isNaN(token) || token === '(';

        if (anteriorEhValor && atualEhValorOuAbre) {
          tokens.push('*');
        }
      }

      // Identifica sinais negativos unários
      const ehUnario =
        token === '-' &&
        (i === 0 || ['(', '+', '-', '*', '/'].includes(anterior));

      tokens.push(ehUnario ? 'u-' : token);
    }

    const precedencia = { '+': 1, '-': 1, '*': 2, '/': 2, 'u-': 3, '%': 4 };
    const filaSaida = [];
    const pilhaOperadores = [];

    for (const token of tokens) {
      if (!isNaN(token)) {
        const num = parseFloat(token);
        if (isNaN(num)) return "Erro"; // Ex: usuário digitou apenas "."
        filaSaida.push(num);
      } else if (token === '%') {
        filaSaida.push('%');
      } else if (token === '(') {
        pilhaOperadores.push(token);
      } else if (token === ')') {
        while (pilhaOperadores.length && pilhaOperadores[pilhaOperadores.length - 1] !== '(') {
          filaSaida.push(pilhaOperadores.pop());
        }
        pilhaOperadores.pop();
      } else if (token in precedencia) {
        while (
          pilhaOperadores.length &&
          pilhaOperadores[pilhaOperadores.length - 1] !== '(' &&
          (token !== 'u-' && precedencia[pilhaOperadores[pilhaOperadores.length - 1]] >= precedencia[token])
        ) {
          filaSaida.push(pilhaOperadores.pop());
        }
        pilhaOperadores.push(token);
      }
    }

    while (pilhaOperadores.length) {
      filaSaida.push(pilhaOperadores.pop());
    }

    const pilhaCalculo = [];
    for (const item of filaSaida) {
      if (typeof item === 'number') {
        pilhaCalculo.push(item);
      } else if (item === 'u-') {
        if (pilhaCalculo.length < 1) return "Erro";
        pilhaCalculo.push(-pilhaCalculo.pop());
      } else if (item === '%') {
        if (pilhaCalculo.length < 1) return "Erro";
        pilhaCalculo.push(pilhaCalculo.pop() / 100);
      } else {
        // Operadores binários exigem pelo menos 2 números na pilha
        if (pilhaCalculo.length < 2) return "Erro";
        const b = pilhaCalculo.pop();
        const a = pilhaCalculo.pop();

        if (item === '+') pilhaCalculo.push(a + b);
        if (item === '-') pilhaCalculo.push(a - b);
        if (item === '*') pilhaCalculo.push(a * b);
        if (item === '/') {
          if (b === 0) return "Erro";
          pilhaCalculo.push(a / b);
        }
      }
    }

    // No final, deve sobrar exatamente 1 número válido na pilha
    if (pilhaCalculo.length !== 1) return "Erro";

    const resultado = pilhaCalculo[0];

    // Bloqueia NaN, undefined, Infinity ou -Infinity
    if (typeof resultado !== 'number' || !Number.isFinite(resultado)) {
      return "Erro";
    }

    return Number(resultado.toFixed(10));
  } catch {
    return "Erro";
  }
}

divBotoes.addEventListener("click", registrarBotaoClicado);