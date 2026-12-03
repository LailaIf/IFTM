function criarPainel(titulo, mensagem, botoes) {
    const painel = document.createElement("div");
    painel.className = "panelInfo";

    const conteudo = document.createElement("div");
    conteudo.className = "contentPanel";

    const tituloPainel = document.createElement("p");
    tituloPainel.textContent = titulo;
    conteudo.appendChild(tituloPainel);

    if (mensagem) {
        const texto = document.createElement("p");
        texto.className = "textoInstrucao";
        texto.textContent = mensagem;
        conteudo.appendChild(texto);
    }

    botoes.forEach(function(item) {
        const botao = document.createElement("button");
        botao.textContent = item.texto;
        botao.addEventListener("click", item.acao);
        conteudo.appendChild(botao);
    });

    painel.appendChild(conteudo);
    document.body.appendChild(painel);
}

function escolherNivel() {
    criarPainel("ESCOLHA A DIFICULDADE", "", [
        {
            texto: "FÁCIL",
            acao: function() {
                mostrarInstrucoes("facil", 40);
            }
        },
        {
            texto: "MÉDIO",
            acao: function() {
                mostrarInstrucoes("medio", 30);
            }
        },
        {
            texto: "DIFÍCIL",
            acao: function() {
                mostrarInstrucoes("dificil", 20);
            }
        }
    ]);
}

function mostrarInstrucoes(nivel, duracao) {
    document.querySelector(".panelInfo").remove();

    criarPainel("COMO JOGAR",
        "Encontre os 5 objetos da lista antes que o tempo acabe. Use W, A, S e D ou as setas para movimentar o personagem. Mova o mouse para direcionar a lanterna. Clique em PLAY para começar, em PAUSE para pausar o jogo e EXIT para voltar à escolha de níveis.",
        [{
            texto: "COMEÇAR",
            acao: function() {

                if (nivel === "facil") {
                    window.location.href = "jogo.html?tempo=" + duracao;
                }

                else if (nivel === "medio") {
                    window.location.href = "jogoM.html?tempo=" + duracao;
                }

                else if (nivel === "dificil") {
                    window.location.href = "jogoD.html?tempo=" + duracao;
                }

            }
        }]
    );
}
document.getElementById("jogar").addEventListener("click", function() {
    this.disabled = true;
    escolherNivel();
});

if (new URLSearchParams(window.location.search).get("escolher") === "1") {
    document.getElementById("jogar").style.display = "none";
    escolherNivel();
}
