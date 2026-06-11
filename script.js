const simbolos = [
    "🍎","🍌","🍇","🍉",
    "🍓","🍒","🥝","🍍"
];

let modoSelecionado = "normal";
let nomeJogador = "";

let cartas = [];
let primeira = null;
let segunda = null;
let bloqueado = false;

let jogadas = 0;
let pares = 0;
let tempo = 0;
let intervalo;

/* LOGIN */

function entrar(){

    const nome =
    document
    .getElementById("nomeJogador")
    .value;

    if(nome.trim() === ""){

        alert("Digite seu nome.");

        return;
    }

    nomeJogador = nome;

    document
    .getElementById("boasVindas")
    .innerHTML =
    `Olá, ${nomeJogador}! 👋`;

    document
    .getElementById("login")
    .style.display = "none";

    document
    .getElementById("conteudo")
    .style.display = "block";

}

/* MODOS */

function selecionarModo(
    modo,
    elemento
){

    modoSelecionado = modo;

    document
    .querySelectorAll(".card")
    .forEach(card =>
        card.classList.remove(
            "selecionado"
        )
    );

    elemento.classList.add(
        "selecionado"
    );

}

/* UTILIDADES */

function embaralhar(array){

    return array.sort(
        () => Math.random() - 0.5
    );

}

/* JOGO */

function iniciarJogo(){

    document.body.classList.remove(
        "tea",
        "idoso",
        "motora"
    );

    if(
        modoSelecionado !== "normal"
    ){

        document.body.classList.add(
            modoSelecionado
        );

    }

    const tabuleiro =
    document.getElementById(
        "tabuleiro"
    );

    tabuleiro.innerHTML = "";

    cartas =
    embaralhar([
        ...simbolos,
        ...simbolos
    ]);

    primeira = null;
    segunda = null;
    bloqueado = false;

    jogadas = 0;
    pares = 0;
    tempo = 0;

    document
    .getElementById("jogadas")
    .textContent = 0;

    document
    .getElementById("tempo")
    .textContent = 0;

    document
    .getElementById("vitoria")
    .innerHTML = "";

    clearInterval(intervalo);

    intervalo = setInterval(() => {

        tempo++;

        document
        .getElementById("tempo")
        .textContent = tempo;

    },1000);

    cartas.forEach(simbolo => {

        const carta =
        document.createElement(
            "div"
        );

        carta.classList.add(
            "carta"
        );

        carta.dataset.simbolo =
        simbolo;

        carta.innerHTML =
        simbolo;

        carta.addEventListener(
            "click",
            virarCarta
        );

        tabuleiro.appendChild(
            carta
        );

    });

}

/* VIRAR CARTA */

function virarCarta(){

    if(bloqueado)
        return;

    if(
        this.classList.contains(
            "acertou"
        )
    )
        return;

    if(this === primeira)
        return;

    this.classList.add(
        "virada"
    );

    if(!primeira){

        primeira = this;

        return;
    }

    segunda = this;

    jogadas++;

    document
    .getElementById("jogadas")
    .textContent = jogadas;

    if(

        primeira.dataset.simbolo ===
        segunda.dataset.simbolo

    ){

        primeira.classList.add(
            "acertou"
        );

        segunda.classList.add(
            "acertou"
        );

        pares++;

        primeira = null;
        segunda = null;

        if(
            pares === simbolos.length
        ){

            clearInterval(
                intervalo
            );

            let pontos =
            1000 -
            (tempo * 5) -
            (jogadas * 10);

            if(
                pontos < 0
            ){
                pontos = 0;
            }

            document
            .getElementById(
                "vitoria"
            )
            .innerHTML =
            `
            🎉 Parabéns ${nomeJogador}!<br><br>

            ⏱ Tempo: ${tempo}s<br>

            🎯 Jogadas: ${jogadas}<br>

            ⭐ Pontuação: ${pontos}<br><br>

            🏆 Sua pontuação foi salva no ranking!
            `;

            salvarRanking(
                pontos
            );

        }

    }else{

        bloqueado = true;

        setTimeout(() => {

            primeira.classList.remove(
                "virada"
            );

            segunda.classList.remove(
                "virada"
            );

            primeira = null;
            segunda = null;

            bloqueado = false;

        },1000);

    }

}

/* TEMA */

function alternarTema(){

    document.body.classList.toggle(
        "dark"
    );

}

/* RANKING */

function salvarRanking(
    pontos
){

    let ranking =
    JSON.parse(
        localStorage.getItem(
            "ranking"
        )
    ) || [];

    ranking.push({

        nome: nomeJogador,

        pontos: pontos

    });

    ranking.sort(
        (a,b) =>
        b.pontos - a.pontos
    );

    ranking =
    ranking.slice(0,5);

    localStorage.setItem(

        "ranking",

        JSON.stringify(
            ranking
        )

    );

    mostrarRanking();

}

function mostrarRanking(){

    const lista =
    document.getElementById(
        "ranking"
    );

    let ranking =
    JSON.parse(
        localStorage.getItem(
            "ranking"
        )
    ) || [];

    lista.innerHTML = "";

    ranking.forEach(

        (
            item,
            index
        ) => {

            lista.innerHTML +=
            `
            <li>

            ${index + 1}º -

            ${item.nome}

            ⭐

            ${item.pontos}

            pts

            </li>
            `;

        }

    );

}

mostrarRanking();