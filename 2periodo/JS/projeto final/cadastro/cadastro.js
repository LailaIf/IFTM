document.getElementById("cadastrar").addEventListener("click", function() {
     nome = document.getElementById("usuario").value.trim();
     senha = document.getElementById("senha").value;
     confirmarSenha = document.getElementById("senha2").value;

    if (nome === "" || senha === "" || confirmarSenha === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (senha !== confirmarSenha) {
        alert("As senhas não são iguais!");
        return;
    }

     usuarios = JSON.parse(localStorage.getItem("findRoomUsuarios")) || [];

     usuarioExiste = usuarios.some(function(usuario) {
        return usuario.nome.toLowerCase() === nome.toLowerCase();
    });

    if (usuarioExiste) {
        alert("Esse usuário já está cadastrado!");
        return;
    }

    usuarios.push({
        nome: nome,
        senha: senha
    });

    localStorage.setItem("findRoomUsuarios", JSON.stringify(usuarios));

    alert("Cadastro realizado com sucesso!");
    window.location.href = "../index/index.html";
});
