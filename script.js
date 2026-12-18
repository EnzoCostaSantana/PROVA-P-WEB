const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const mensagem = document.querySelector("#mensagem");
const telefone = document.querySelector("#telefone");
const autorizacao = document.querySelector("#autorizacao");
const aviso = document.querySelector("#aviso");
const formulario = document.querySelector("#formulario");


formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const assuntoMarcado = document.querySelector('input[name="assunto"]:checked');

  if (nome.value.trim().length < 3) {
    aviso.textContent = "O nome precisa ter pelo menos 3 letras!";
  } 
  else if (!email.value.includes("@") || !email.value.includes(".")) {
    aviso.textContent = "O email está inválido!";
  } 
  else if (!assuntoMarcado) {
    aviso.textContent = "Selecione um assunto!";
  }
  else if (mensagem.value.trim().length < 10 || mensagem.value.trim().length > 300) {
    aviso.textContent = "A mensagem deve conter entre 10 e 300 caracteres!";
  } 
  else if (telefone.value.trim().length < 11 || !telefone.value.includes("(") || !telefone.value.includes(")")) {
    aviso.textContent = "O telefone está inválido! Use o formato (XX) XXXXX-XXXX";
  } 
  else if (!autorizacao.checked) {
    aviso.textContent = "Você precisa marcar a autorização!";
  } 
  else {
    aviso.textContent = "Formulário enviado com sucesso!";
  }
});
