 memoria = document.getElementById("memoria");
 cartas = Array.from(document.querySelectorAll(".carta"));
 tempo = document.getElementById("tempo");

 parametros = new URLSearchParams(window.location.search);
let segundos = Number(parametros.get("tempo")) || 40;

let idTempo = null;
let tempoRodando = false;
let jogoFinalizado = false;
let cartasViradas = [];
let paresEncontrados = new Set();
let bloqueiaCartas = false;
let timeoutVirar = null;

function formatarTempo(valor) {
     minutos = Math.floor(valor / 60);
     segundosRestantes = valor % 60;
    return String(minutos).padStart(2, "0") + ":" +
           String(segundosRestantes).padStart(2, "0");
}

tempo.textContent = formatarTempo(segundos);


function embaralharCartas() {
    cartas.sort(function() {
        return Math.random() - 0.5;
    });

    cartas.forEach(function(carta) {
        memoria.appendChild(carta);
    });
}
embaralharCartas();

function mostrarAlerta(titulo, mensagem) {
     painel = document.createElement("div");
    painel.className = "panelInfo";

     conteudo = document.createElement("div");
    conteudo.className = "contentPanel";

     textoTitulo = document.createElement("p");
    textoTitulo.textContent = titulo;
    conteudo.appendChild(textoTitulo);

     textoMensagem = document.createElement("p");
    textoMensagem.className = "textoInstrucao";
    textoMensagem.textContent = mensagem;
    conteudo.appendChild(textoMensagem);

     botao = document.createElement("button");
    botao.textContent = "VOLTAR AOS NÍVEIS";
    botao.addEventListener("click", function() {
        window.location.href = "menu.html?escolher=1";
    });

    conteudo.appendChild(botao);
    painel.appendChild(conteudo);
    document.body.appendChild(painel);
}

 usuarioLogado = localStorage.getItem("findRoomUsuarioLogado");

function finalizarJogo(venceu) {
    if (jogoFinalizado) return;

    jogoFinalizado = true;
    tempoRodando = false;
    clearInterval(idTempo);
    idTempo = null;
    clearTimeout(timeoutVirar);
    bloqueiaCartas = true;

    if (venceu) {
        mostrarAlerta(
            `${usuarioLogado} VOCÊ ENCONTROU TODOS OS PARES!`,
            "Parabéns! Você venceu antes que o tempo acabasse."
        );
    } else {
        mostrarAlerta(
            "TEMPO ESGOTADO!",
            "Você não encontrou todos os pares desta vez. Tente novamente!"
        );
    }
}

function verificarPar() {
     primeira = cartasViradas[0];
     segunda = cartasViradas[1];

    if (primeira.dataset.par === segunda.dataset.par) {
        primeira.classList.add("encontrada");
        segunda.classList.add("encontrada");

        const nomePar = primeira.dataset.par;
        paresEncontrados.add(nomePar);

        const itemLista = document.getElementById(nomePar + "Span");
        itemLista.classList.add("encontrado");

        cartasViradas = [];
        bloqueiaCartas = false;

        if (paresEncontrados.size === 5) {
            finalizarJogo(true);
        }
    } else {
        
        timeoutVirar = setTimeout(function() {
            primeira.classList.remove("virada");
            segunda.classList.remove("virada");
            cartasViradas = [];
            bloqueiaCartas = false;
        }, 900);
    }
}

cartas.forEach(function(carta) {
    carta.addEventListener("click", function() {
        if (!tempoRodando || jogoFinalizado || bloqueiaCartas) return;
        if (carta.classList.contains("virada") ||
            carta.classList.contains("encontrada")) return;

        carta.classList.add("virada");
        cartasViradas.push(carta);

        if (cartasViradas.length === 2) {
            bloqueiaCartas = true;
            verificarPar();
        }
    });
});

document.getElementById("play").addEventListener("click", function() {
    if (idTempo || jogoFinalizado || segundos <= 0) return;

    tempoRodando = true;

    idTempo = setInterval(function() {
        segundos--;
        tempo.textContent = formatarTempo(segundos);

        if (segundos <= 0) {
            segundos = 0;
            tempo.textContent = "00:00";
            finalizarJogo(false);
        }
    }, 1000);
});

document.getElementById("pause").addEventListener("click", function() {
    if (jogoFinalizado) return;

    clearInterval(idTempo);
    idTempo = null;
    tempoRodando = false;
});

document.getElementById("sair").addEventListener("click", function() {
    clearInterval(idTempo);
    clearTimeout(timeoutVirar);
    window.location.href = "../index/index.html";
});
