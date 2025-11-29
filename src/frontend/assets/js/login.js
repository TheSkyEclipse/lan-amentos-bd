function handleLogin() {
  const cpf = document.getElementById("cpfInput").value.trim();
  const senha = document.getElementById("senhaInput").value.trim();
  const erroMsg = document.getElementById("erroMsg");

  if (cpf === "" || senha === "") {
    erroMsg.style.display = "block";
    erroMsg.textContent = "Preencha todos os campos!";
    return;
  }

  erroMsg.style.display = "none";

  fetch("http://localhost:3000/login/auth", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ cpf, senha }),
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.error) {
        alert("CPF ou senha incorretos!");
      } else {
        alert("Login realizado com sucesso!");

        // 🔥 REDIRECIONAMENTO AQUI!
        window.location.href = "cadastro-paciente.html";
      }
    })
    .catch((error) => {
      console.error("Erro ao conectar com a API:", error);
      alert("Erro na conexão com o servidor");
    });
}

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("menu").classList.toggle("active");
});
