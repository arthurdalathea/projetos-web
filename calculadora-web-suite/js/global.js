/* OBS: A CADA VEZ QUE O SITE REDIRECIONA O USUÁRIO PARA UMA NOVA ABA, REGISTRAR ISSO NO HISTÓRICO DE NAVEGAÇÕES */

const TELAS = {
    "aritmetica": 0,
    "imc": 1,
    "juros": 2,
    "bases": 3,
    "geometrica": 4,
    "principal": 5
}
console.log(history);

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
const painelAtividades = document.querySelector("#painel-atividades");
const historicoCalculos = document.querySelector("#historico-calculos");
const calculadoraAritmetica = document.querySelector("#calculadora-aritmetica");
const calculadoraIMC = document.querySelector("#calculadora-imc");
const calculadoraJuros = document.querySelector("#calculadora-juros");
const conversorBases = document.querySelector("#conversor-bases");
const calculadoraGeometrica = document.querySelector("#calculadora-geometrica");


/* CÓDIGO PARA CONTROLAR O RELOAD DA PÁGINA */
const navegacao = performance.getEntriesByType("navigation")[0];

if (navegacao.type === "reload") {
    const estadoAtual = history.state;
    
    if (estadoAtual) mostrarTela(estadoAtual?.tela);
}

/* FUNÇÕES PARA ABRIR E FECHAR MENU */
function abrirMenu() {
    menu.classList.add("aberto");
    overlay.classList.add("ativo");
}

function fecharMenu() {
    menu.classList.remove("aberto");
    overlay.classList.remove("ativo");
}

/* FUNÇÃO PARA ALTERAR O TEMA DO SITE */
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

/* FUNÇÃO PARA VERIFICAR QUAL PÁGINA ESTÁ ATIVADA */
function qualTelaIsAtivada() {
    if (!telaPrincipal.classList.contains("desaparecer")) return telaPrincipal;

    if (!calculadoraAritmetica.classList.contains("desaparecer")) return calculadoraAritmetica;

    if (!calculadoraIMC.classList.contains("desaparecer")) return calculadoraIMC;

    if (!calculadoraJuros.classList.contains("desaparecer")) return calculadoraJuros;

    if (!conversorBases.classList.contains("desaparecer")) return conversorBases;

    if (!calculadoraGeometrica.classList.contains("desaparecer")) return calculadoraGeometrica;
}

/* FUNÇÕES QUE CONTROLAM AS ÂNCORAS DO SITE */
function exibirCalculadora(e) {
    e.preventDefault();

    const ancora = e.target.closest("a");

    if (!ancora) return;
    
    const arrayQueInclue = Array.from(opcoesMenuLateralCalculadoras).includes(ancora) ? opcoesMenuLateralCalculadoras : opcoesCalculadoras;

    if (arrayQueInclue === opcoesMenuLateralCalculadoras) fecharMenu();

    for (let i = 0; i < arrayQueInclue.length; i++) {
        if (arrayQueInclue[i] === ancora) {
            const telaAtivada = qualTelaIsAtivada();
            telaAtivada.classList.add("desaparecer");

            if (i === TELAS.aritmetica) {
                calculadoraAritmetica.classList.remove("desaparecer");
                history.pushState({tela: TELAS.aritmetica}, null, null);
                console.log(history);
            } else if (i === TELAS.imc) {
                calculadoraIMC.classList.remove("desaparecer");
                history.pushState({tela: TELAS.imc}, null, null);
                console.log(history);
            } else if (i === TELAS.juros) {
                calculadoraJuros.classList.remove("desaparecer");
                history.pushState({tela: TELAS.juros}, null, null);
                console.log(history);
            } else if (i === TELAS.bases) {
                conversorBases.classList.remove("desaparecer");
                history.pushState({tela: TELAS.bases}, null, null);
                console.log(history);
            } else {
                calculadoraGeometrica.classList.remove("desaparecer");
                history.pushState({tela: TELAS.geometrica}, null, null);
                console.log(history);
            }
        }   
    }
}

function exibirOutros(e) {
    e.preventDefault();

    const alvo = e.target.closest("a");

    if (!alvo) return;

    fecharMenu();

    for (let i = 0; i < opcoesMenuLateralOutros.length; i++) {

        if (alvo === opcoesMenuLateralOutros[i]) {
            const telaAtivada = qualTelaIsAtivada();
            
            if (telaAtivada !== telaPrincipal) {
                telaAtivada.classList.add("desaparecer");
                telaPrincipal.classList.remove("desaparecer");
            }
            
            if (i === 0) {
                painelAtividades.scrollIntoView();
            } else {
                historicoCalculos.scrollIntoView();
            }
            
            history.pushState({tela: TELAS.principal}, null, null);
            console.log(history);
        }
    }
}

/* FUNÇÃO PARA O BOTAO/IMAGEM DE VOLTAR PARA O MENU */
function voltarParaTelaPrincipal(e) {
    e.preventDefault();

    const telaAtivada =  qualTelaIsAtivada();
    telaAtivada.classList.add("desaparecer");
    telaPrincipal.classList.remove("desaparecer");

    if (telaAtivada !== telaPrincipal) {
        history.pushState({tela: TELAS.principal}, null, null);
    }
    console.log(history);
}

/* FUNÇÃO PARA MOSTRAR A TELA DESEJADA */
function mostrarTela(tela) {
    if (tela === null) return;

    const telaAtual = qualTelaIsAtivada();
    telaAtual.classList.add("desaparecer");

    if (tela === TELAS.aritmetica) {
        calculadoraAritmetica.classList.remove("desaparecer");
    } else if (tela === TELAS.imc) {
        calculadoraIMC.classList.remove("desaparecer");
    } else if (tela === TELAS.juros) {
        calculadoraJuros.classList.remove("desaparecer");
    } else if (tela === TELAS.bases) {
        conversorBases.classList.remove("desaparecer");
    } else if (tela === TELAS.geometrica) {
        calculadoraGeometrica.classList.remove("desaparecer");
    } else {
        telaPrincipal.classList.remove("desaparecer");
    }
}


botaoAbrir.addEventListener("click", abrirMenu);

botaoFechar.addEventListener("click", fecharMenu);

overlay.addEventListener("click", fecharMenu);

botaoTema.addEventListener("click", alterarTema);

divMenuLateralCalculadoras.addEventListener("click", exibirCalculadora);

containerCalculadoras.addEventListener("click", exibirCalculadora);

logoHeader.addEventListener("click", voltarParaTelaPrincipal);

divMenuLateralOutros.addEventListener("click", exibirOutros);

window.addEventListener("popstate", (e) => {
    console.log(history.state);


    mostrarTela(e.state?.tela);
});

