// Menu mobile
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  menuBtn.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

// Formulário de agendamento: monta a mensagem e abre o WhatsApp
const form = document.getElementById("formAgendamento");
const note = document.getElementById("formNote");
const dataInput = document.getElementById("data");

// Não permite escolher data passada: o mínimo é hoje.
const hoje = new Date();
const hojeISO = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}`;
dataInput.min = hojeISO;

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const especialidade = document.getElementById("especialidade").value;
  const data = dataInput.value;

  if (!nome || !especialidade || !data) {
    note.textContent = "Preencha nome, especialidade e data para continuar.";
    return;
  }

  if (data < hojeISO) {
    note.textContent = "Escolha uma data de hoje em diante para agendar.";
    return;
  }

  const [ano, mes, dia] = data.split("-");
  const dataBr = `${dia}/${mes}/${ano}`;
  const mensagem = `Olá! Meu nome é ${nome}. Quero agendar uma consulta de ${especialidade} para ${dataBr} na Clínica Vida Plena.`;
  const url = `https://wa.me/5511999999999?text=${encodeURIComponent(mensagem)}`;

  note.textContent = "Abrindo o WhatsApp para confirmar seu agendamento…";
  window.open(url, "_blank", "noopener");
});
