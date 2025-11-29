console.log("JS carregado!");

const hamburguer = document.querySelector("#toggle-btn");

hamburguer.addEventListener("click", function () {
  document.querySelector("#sidebar").classList.toggle("expand");
});

// ----------------------------BOTÃO DE ORDENAÇÃO----------------------
const btn = document.getElementById("order-btn");
const menu = document.getElementById("order-menu");
const currentOrder = document.getElementById("current-order");

// ABRIR / FECHAR DROPDOWN
btn.addEventListener("click", () => {
  menu.classList.toggle("hidden");
});

// FECHAR AO CLICAR FORA
document.addEventListener("click", (e) => {
  if (!btn.contains(e.target) && !menu.contains(e.target)) {
    menu.classList.add("hidden");
  }
});

// CLICAR EM UMA OPÇÃO DE ORDENAR
menu.querySelectorAll("li").forEach((option) => {
  option.addEventListener("click", () => {
    const order = option.dataset.order;
    const text = option.textContent;

    currentOrder.textContent = text; // muda o texto do botão
    menu.classList.add("hidden"); // fecha o menu

    // aqui você chama sua função real de ordenação
    ordenarPacientes(order);
  });
});

// Função de ordenação (exemplo)
function ordenarPacientes(tipo) {
  console.log("Ordenar por:", tipo);

  // Aqui você implementa:
  // - ordenar por nome (A-Z, Z-A)
  // - ordenar por idade crescente / decrescente
  // - re-renderizar os pacientes na tela
}

// -----------------------------------------------------------------------

function calcularIdade(dataISO) {
  const hoje = new Date();
  const nascimento = new Date(dataISO);

  let idade = hoje.getFullYear() - nascimento.getFullYear();
  const mes = hoje.getMonth() - nascimento.getMonth();

  if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
    idade--;
  }

  return idade;
}

async function carregarPacientes() {
  try {
    const resposta = await fetch("http://localhost:3000/paciente");
    console.log("Status da resposta:", resposta.status);

    const pacientes = await resposta.json();
    console.log("Pacientes recebidos:", pacientes);

    document.getElementById("total-num").textContent = pacientes.length;

    renderizarPacientes(pacientes);
  } catch (erro) {
    console.error("Erro ao carregar pacientes:", erro);
  }
}

function renderizarPacientes(lista) {
  const container = document.getElementById("patient-list");

  container.innerHTML = ""; // limpa antes de montar

  lista.forEach((p) => {
    const card = `
      <div class="card" style="width: 18rem">
        <div class="card-body">
          <div class="card-top">
            <div class="card-top-right">
              <h5 class="card-title">${p.nome}</h5>
            </div>
            <div class="card-top-left">
              <button
                class="btn-card edit"
                data-id="${p.id}"
                data-bs-toggle="modal"
                data-bs-target="#modalEditarPaciente"
              >
                <i class="lni lni-pen-to-square"></i>
              </button>

              <button
                class="btn-card trash"
                data-id="${p.id}"
                data-bs-toggle="modal"
                data-bs-target="#confirmDeleteModal"
              >
                <i class="lni lni-trash-3"></i>
              </button>
            </div>
          </div>

          <div class="card-data">
            <div class="card-data-item">
              <i class="lni lni-cake-1"></i>
<span>${calcularIdade(p.data_nascimento)} anos</span>
            </div>
            <div class="card-data-item">
              <i class="lni lni-telephone-1"></i>
              <span>${p.telefone}</span>
            </div>
            <div class="card-data-item">
              <i class="lni lni-envelope-1"></i>
              <span>${p.email}</span>
            </div>
          </div>

          <div class="card-data-bottom">
            <span>${p.observacoes}</span>
          </div>
        </div>
      </div>
    `;

    container.innerHTML += card;
  });
}
document.addEventListener("DOMContentLoaded", carregarPacientes);

let idPacienteEditando = null;

async function carregarPacienteParaEdicao(id) {
  try {
    const response = await fetch(`http://localhost:3000/paciente/${id}`);
    const p = await response.json();

    const dataFormatada = p.data_nascimento
      ? p.data_nascimento.split("T")[0]
      : "";

    document.querySelector("#editarNome").value = p.nome;
    document.querySelector("#editarEmail").value = p.email;
    document.querySelector("#editarTelefone").value = p.telefone;
    document.querySelector("#editarNascimento").value = dataFormatada;
    document.querySelector("#editarObservacoes").value = p.observacoes;

    idPacienteEditando = id;
  } catch (erro) {
    console.error("Erro ao carregar paciente para edição:", erro);
  }
}

// Abre modal ao clicar no botão de editar
document.addEventListener("click", async function (e) {
  const botaoEditar = e.target.closest(".edit");
  const botaoExcluir = e.target.closest(".trash");

  if (botaoEditar) {
    const id = botaoEditar.dataset.id;
    console.log("Abrindo modal para editar paciente:", id);
    await carregarPacienteParaEdicao(id);
  }

  if (botaoExcluir) {
    const id = botaoExcluir.dataset.id;
    console.log("Preparando exclusão do paciente:", id);
    prepararExclusao(id);
  }
});

async function atualizarPaciente(id, dadosAtualizados) {
  try {
    const resposta = await fetch(`http://localhost:3000/paciente/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dadosAtualizados),
    });

    if (!resposta.ok) {
      throw new Error("Erro ao atualizar paciente");
    }

    const result = await resposta.json();
    console.log("✅ Paciente atualizado:", result);

    // recarrega os cards
    carregarPacientes();

    // Fecha o modal (Bootstrap 5)
    const modalEl = document.getElementById("modalEditarPaciente");
    const modal = bootstrap.Modal.getInstance(modalEl);
    modal.hide();
  } catch (erro) {
    console.error("Erro ao atualizar:", erro);
  }
}

// Evento do botão "Salvar Alterações"
document
  .querySelector("#modalEditarPaciente .btn-success-custom")
  .addEventListener("click", () => {
    if (!idPacienteEditando)
      return console.error("ID do paciente não definido!");

    const dadosAtualizados = {
      nome: document.querySelector("#editarNome").value,
      email: document.querySelector("#editarEmail").value,
      telefone: document.querySelector("#editarTelefone").value,
      data_nascimento: document.querySelector("#editarNascimento").value,
      observacoes: document.querySelector("#editarObservacoes").value,
    };

    atualizarPaciente(idPacienteEditando, dadosAtualizados);
  });

// ---------------------------- INSERÇÃO DE PACIENTES ----------------------------

document
  .getElementById("btn-new-patient")
  ?.addEventListener("click", async () => {
    const nomeInput = document.getElementById("novoNome");
    if (!nomeInput) return console.error("Campo 'novoNome' não encontrado");

    const novoPaciente = {
      nome: nomeInput.value,
      email: document.getElementById("novoEmail").value,
      telefone: document.getElementById("novoTelefone").value,
      data_nascimento: document.getElementById("novoNascimento").value,
      observacoes: document.getElementById("novoObservacoes").value,
    };

    try {
      const resposta = await fetch("http://localhost:3000/paciente", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(novoPaciente),
      });

      if (!resposta.ok) throw new Error("Erro ao criar paciente");

      const result = await resposta.json();
      console.log("✅ Paciente criado:", result);

      carregarPacientes();

      const modalEl = document.getElementById("modalPaciente");
      if (modalEl) bootstrap.Modal.getInstance(modalEl)?.hide();

      // Limpa o formulário
      document.getElementById("novoNome").value = "";
      document.getElementById("novoEmail").value = "";
      document.getElementById("novoTelefone").value = "";
      document.getElementById("novoNascimento").value = "";
      document.getElementById("novoObservacoes").value = "";
    } catch (erro) {
      console.error("Erro ao criar paciente:", erro);
    }
  });

// ---------------------------- EXCLUSÃO DE PACIENTES ----------------------------
let idParaExcluir = null;

function prepararExclusao(id) {
  idParaExcluir = id;
}

document
  .querySelector("#confirmDeleteBtn")
  .addEventListener("click", async () => {
    try {
      await fetch(`http://localhost:3000/paciente/${idParaExcluir}`, {
        method: "DELETE",
      });

      // Fecha o modal
      const deleteModalEl = document.getElementById("confirmDeleteModal");
      const modal = bootstrap.Modal.getInstance(deleteModalEl);
      modal.hide();

      // Recarrega a lista de pacientes
      carregarPacientes();
    } catch (erro) {
      console.error("Erro ao deletar paciente:", erro);
    }
  });
