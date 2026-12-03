document.getElementById("btnTestar").addEventListener("click", function() {

    let painel = document.createElement("div");
    painel.classList.add("panelInfo");

    let conteudo = document.createElement("div");
    conteudo.classList.add("contentPanel");

    let titulo = document.createElement("p");
    titulo.innerHTML = "ESCOLHA A DIFICULDADE";

    conteudo.appendChild(titulo);

    // Botão Fácil
    let facil = document.createElement("button");
    facil.innerHTML = "FÁCIL";

    facil.addEventListener("click", function() {
        window.location.href = "../jogo/jogo.html";
    });

    // Botão Médio
    let medio = document.createElement("button");
    medio.innerHTML = "MÉDIO";

    medio.addEventListener("click", function() {
        window.location.href = "../medio e dificil/jogoM.html";
    });

    // Botão Difícil
    let dificil = document.createElement("button");
    dificil.innerHTML = "DIFÍCIL";

    dificil.addEventListener("click", function() {
        window.location.href = "../medio e dificil/jogoD.html";
    });

    conteudo.appendChild(facil);
    conteudo.appendChild(medio);
    conteudo.appendChild(dificil);

    painel.appendChild(conteudo);
    document.body.appendChild(painel);
});