 botaoEntrar = document.getElementById("entrar");

botaoEntrar.addEventListener("click", function() {
     usuarioDigitado = document.getElementById("usuario").value.trim();
     senhaDigitada = document.getElementById("senha").value;

     usuarios = JSON.parse(localStorage.getItem("findRoomUsuarios")) || [];

     usuarioEncontrado = usuarios.find(function(usuario) {
        return usuario.nome.toLowerCase() === usuarioDigitado.toLowerCase();
    });

    if (!usuarioEncontrado) {
        alert("Esse usuário não existe! Faça seu cadastro primeiro.");
        return;
    }

    if (usuarioEncontrado.senha !== senhaDigitada) {
        alert("Senha incorreta!");
        return;
    }

    localStorage.setItem("findRoomUsuarioLogado", usuarioEncontrado.nome);
    window.location.href = "../jogo/menu.html";
});
