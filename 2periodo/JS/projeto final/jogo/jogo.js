const quarto = document.getElementById("quarto");
const personagem = document.querySelector(".personagem");
const canvas = document.getElementById("iluminacao");
const ctx = canvas.getContext("2d");
const tempo = document.getElementById("tempo");

const parametros = new URLSearchParams(window.location.search);
let segundos = Number(parametros.get("tempo")) || 50;


let x = 230;
let y = 170;


let mouseX = 100;
let mouseY = 190;


let teclas = {};

let idTempo = null;
let tempoRodando = false;
let jogoFinalizado = false;
let objetosEncontrados = new Set();

const objetos = ["chave", "livro", "borboleta", "fone", "oculos"];


function ajustarCanvas() {
    canvas.width = quarto.clientWidth;
    canvas.height = quarto.clientHeight;
}
ajustarCanvas();
window.addEventListener("resize", ajustarCanvas);

tempo.textContent = formatarTempo(segundos);

function formatarTempo(valor) {
    return "00:" + String(valor).padStart(2, "0");
}


quarto.addEventListener("mousemove", function(event) {
    const posicao = quarto.getBoundingClientRect();
    mouseX = event.clientX - posicao.left;
    mouseY = event.clientY - posicao.top;
});

document.addEventListener("keydown", function(event) {
    if (!tempoRodando || jogoFinalizado) return;
    teclas[event.key.toLowerCase()] = true;
});

document.addEventListener("keyup", function(event) {
    teclas[event.key.toLowerCase()] = false;
});


function movimentar() {
    
    if (!tempoRodando || jogoFinalizado) return;

    let velocidade = 3;

    if (teclas["w"] || teclas["arrowup"]) y -= velocidade;
    if (teclas["s"] || teclas["arrowdown"]) y += velocidade;
    if (teclas["a"] || teclas["arrowleft"]) x -= velocidade;
    if (teclas["d"] || teclas["arrowright"]) x += velocidade;

    x = Math.max(0, Math.min(x, quarto.clientWidth - personagem.offsetWidth));
    y = Math.max(0, Math.min(y, quarto.clientHeight - personagem.offsetHeight));

    personagem.style.left = x + "px";
    personagem.style.top = y + "px";
}


function desenharLanterna() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(0, 0, 0, 0.94)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    let centroX = x + personagem.offsetWidth / 2;
    let centroY = y + personagem.offsetHeight / 2;

    let angulo = Math.atan2(
        mouseY - centroY,
        mouseX - centroX
    );

    let diferenca = Math.atan2(
        Math.sin(angulo - Math.PI),
        Math.cos(angulo - Math.PI)
    );

    diferenca = Math.max(
        -Math.PI / 4,
        Math.min(diferenca, Math.PI / 4)
    );

    angulo = Math.PI + diferenca;

    let distancia = 150;
    let abertura = 0.30;

    let x1 = centroX + Math.cos(angulo - abertura) * distancia;
    let y1 = centroY + Math.sin(angulo - abertura) * distancia;
    let x2 = centroX + Math.cos(angulo + abertura) * distancia;
    let y2 = centroY + Math.sin(angulo + abertura) * distancia;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.moveTo(centroX, centroY);
    ctx.lineTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.closePath();
    ctx.fill();

    let luz = ctx.createRadialGradient(
        centroX, centroY, 5,
        centroX, centroY, 55
    );

    luz.addColorStop(0, "rgba(0,0,0,1)");
    luz.addColorStop(1, "rgba(0,0,0,0)");

    ctx.fillStyle = luz;
    ctx.beginPath();
    ctx.arc(centroX, centroY, 55, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalCompositeOperation = "source-over";
}


function mostrarAlerta(titulo, mensagem) {
    const painel = document.createElement("div");
    painel.className = "panelInfo";

    const conteudo = document.createElement("div");
    conteudo.className = "contentPanel";

    const textoTitulo = document.createElement("p");
    textoTitulo.textContent = titulo;
    conteudo.appendChild(textoTitulo);

    const textoMensagem = document.createElement("p");
    textoMensagem.className = "textoInstrucao";
    textoMensagem.textContent = mensagem;
    conteudo.appendChild(textoMensagem);

    const botao = document.createElement("button");
    botao.textContent = "VOLTAR AOS NÍVEIS";
    botao.addEventListener("click", function() {
        window.location.href = "menu.html?escolher=1";
    });

    conteudo.appendChild(botao);
    painel.appendChild(conteudo);
    document.body.appendChild(painel);
}


function finalizarJogo(venceu) {
    if (jogoFinalizado) return;

    jogoFinalizado = true;
    tempoRodando = false;
    clearInterval(idTempo);
    idTempo = null;
    teclas = {};

    if (venceu) {
        mostrarAlerta("VOCÊ ACHOU TODOS OS OBJETOS!", "Parabéns! Você conseguiu encontrar tudo antes do tempo acabar.");
    } else {
        mostrarAlerta("TEMPO ESGOTADO!", "Você não encontrou todos os objetos desta vez. Tente novamente!");
    }
}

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
    clearInterval(idTempo);
    idTempo = null;
    tempoRodando = false;
    teclas = {};
});


document.getElementById("sair").addEventListener("click", function() {
    clearInterval(idTempo);
    window.location.href = "menu.html?escolher=1";
});


objetos.forEach(function(id) {
    document.getElementById(id).addEventListener("click", function() {
        if (!tempoRodando || jogoFinalizado || objetosEncontrados.has(id)) return;

        objetosEncontrados.add(id);

        const itemLista = document.getElementById(id + "Span");
        itemLista.style.backgroundColor = "rgb(132, 207, 61)";
        itemLista.style.color = "black";

        
        this.parentElement.style.visibility = "hidden";

        if (objetosEncontrados.size === objetos.length) {
            finalizarJogo(true);
        }
    });
});


function jogo() {
    movimentar();
    desenharLanterna();
    requestAnimationFrame(jogo);
}

jogo();
