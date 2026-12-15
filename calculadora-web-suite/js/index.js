const menu = document.querySelector("#menu-lateral");
const overlay = document.querySelector("#overlay");

const body = document.querySelector("body");

const botaoAbrir = document.querySelector("#botao-abrir-menu");
const botaoFechar = document.querySelector("#botao-fechar-menu");
const botaoTema = document.querySelector("#botao-tema");

const logoHeader = document.querySelector("#logo");
const logoTemaClaro = document.querySelector('#logo-tema-claro');
const logoTemaEscuro = document.querySelector('#logo-tema-escuro');
const logoPequenaTemaClaro = document.querySelector('#logo-pequena-tema-claro');
const logoPequenaTemaEscuro = document.querySelector("#logo-pequena-tema-escuro");
const iconeSol = document.querySelector('#icone-sol');
const iconeLua = document.querySelector('#icone-lua');

const divMenuLateralCalculadoras = document.querySelector("#opcoes-menu-lateral-calculadoras");
const opcoesMenuLateralCalculadoras = divMenuLateralCalculadoras.querySelectorAll("a");

const divMenuLateralOutros = document.querySelector("#opcoes-menu-lateral-outros");
const opcoesMenuLateralOutros = divMenuLateralOutros.querySelectorAll("a");

const containerCalculadoras = document.querySelector("#container-calculadoras");
const opcoesCalculadoras = containerCalculadoras.querySelectorAll("a");

const telaPrincipal = document.querySelector("#tela-principal");
const calculadoraAritmetica = document.querySelector("#calculadora-aritmetica");
const calculadoraIMC = document.querySelector("#calculadora-imc");
const calculadoraJuros = document.querySelector("#calculadora-juros");
const calculadoraBases = document.querySelector("#calculadora-bases");
const calculadoraGeometrica = document.querySelector("#calculadora-geometrica");


function abrirMenu() {
    menu.classList.add("aberto");
    overlay.classList.add("ativo");
}

function fecharMenu() {
    menu.classList.remove("aberto");
    overlay.classList.remove("ativo");
}

function alterarTema() {
    const éTemaEscuro = document.body.classList.toggle("dark");

    if (éTemaEscuro) {
        iconeSol.classList.add("desaparecer");
        logoPequenaTemaClaro.classList.add("desaparecer");
        logoTemaClaro.classList.add('desaparecer');
        logoTemaEscuro.classList.remove('desaparecer');
        iconeLua.classList.remove("desaparecer");
        logoPequenaTemaEscuro.classList.remove("desaparecer");

    } else {
        iconeSol.classList.remove("desaparecer");
        logoPequenaTemaClaro.classList.remove("desaparecer");
        logoTemaClaro.classList.remove('desaparecer');
        logoTemaEscuro.classList.add('desaparecer');
        iconeLua.classList.add("desaparecer");
        logoPequenaTemaEscuro.classList.add("desaparecer");
    }


}

function qualTelaIsAtivada() {
    if (!telaPrincipal.classList.contains("desaparecer")) return telaPrincipal;

    if (!calculadoraAritmetica.classList.contains("desaparecer")) return calculadoraAritmetica;

    if (!calculadoraIMC.classList.contains("desaparecer")) return calculadoraIMC;

    if (!calculadoraJuros.classList.contains("desaparecer")) return calculadoraJuros;

    if (!calculadoraBases.classList.contains("desaparecer")) return calculadoraBases;

    if (!calculadoraGeometrica.classList.contains("desaparecer")) return calculadoraGeometrica;
}

function escolherCalculadora(e) {
    const ancora = e.target.closest("a");

    if (!ancora) return;
    
    const arrayQueInclue = Array.from(opcoesMenuLateralCalculadoras).includes(ancora) ? opcoesMenuLateralCalculadoras : opcoesCalculadoras;

    if (arrayQueInclue === opcoesMenuLateralCalculadoras) fecharMenu();

    for (let i = 0; i < arrayQueInclue.length; i++) {
        if (arrayQueInclue[i] === ancora) {
            const telaAtivada = qualTelaIsAtivada();
            telaAtivada.classList.add("desaparecer");

            if (i === 0) {
                calculadoraAritmetica.classList.remove("desaparecer");
            } else if (i === 1) {
                calculadoraIMC.classList.remove("desaparecer");
            } else if (i === 2) {
                calculadoraJuros.classList.remove("desaparecer");
            } else if (i === 3) {
                calculadoraBases.classList.remove("desaparecer");
            } else {
                calculadoraGeometrica.classList.remove("desaparecer");
            }
        }   
    }
}

function escolherOutros(e) {
    const alvo = e.target.closest("a");

    if (!alvo) return;

    fecharMenu();

    for (let i = 0; i < opcoesMenuLateralOutros.length; i++) {
        if (alvo === opcoesMenuLateralCalculadoras[i]) {
            const telaAtivada = qualTelaIsAtivada();
            
            if (telaAtivada !== telaPrincipal) {
                telaAtivada.classList.add("desaparecer");
                telaPrincipal.classList.remove("desaparecer");
            }
        }
    }
}

function voltarParaTelaPrincipal() {
    qualTelaIsAtivada().classList.add("desaparecer");
    telaPrincipal.classList.remove("desaparecer");
}


botaoAbrir.addEventListener("click", abrirMenu);

botaoFechar.addEventListener("click", fecharMenu);

overlay.addEventListener("click", fecharMenu);

botaoTema.addEventListener("click", alterarTema);

divMenuLateralCalculadoras.addEventListener("click", escolherCalculadora);

containerCalculadoras.addEventListener("click", escolherCalculadora);

logoHeader.addEventListener("click", voltarParaTelaPrincipal);

divMenuLateralOutros.addEventListener("click", escolherOutros);
