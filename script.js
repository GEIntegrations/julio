document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("formCadastro");
    const feedback = document.getElementById("mensagemFeedback");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault(); // Impede o recarregamento padrão da página

            const nome = document.getElementById("nome").value.trim();
            const email = document.getElementById("email").value.trim();
            const senha = document.getElementById("senha").value;
            const telefone = document.getElementById("telefone").value.trim();
            const nascimento = document.getElementById("nascimento").value;
            const favorito = document.getElementById("produtoFavorito").value;

            // Validações dos campos obrigatórios
            if (nome.length < 3) {
                exibirErro("Por favor, digite seu nome completo (mínimo 3 caracteres).");
                return;
            }

            if (!email.includes("@") || !email.includes(".")) {
                exibirErro("Por favor, insira um endereço de e-mail válido.");
                return;
            }

            if (senha.length < 6) {
                exibirErro("A senha deve ter no mínimo 6 caracteres.");
                return;
            }

            if (telefone === "") {
                exibirErro("Por favor, informe um número de telefone.");
                return;
            }

            if (nascimento === "") {
                exibirErro("Por favor, selecione sua data de nascimento.");
                return;
            }

            if (favorito === "") {
                exibirErro("Por favor, selecione sua categoria favorita.");
                return;
            }

            // Sucesso na validação
            feedback.style.color = "#2e7d32";
            feedback.textContent = "Cadastro realizado com sucesso! Bem-vindo(a) ao Clube Pão Dourado, " + nome + ".";
            alert("Mensagem enviada! Cadastro realizado com sucesso para " + nome + ".");
            form.reset();
        });
    }

    function exibirErro(mensagem) {
        feedback.style.color = "#c62828";
        feedback.textContent = "Erro: " + mensagem;
        alert(mensagem);
    }
});
