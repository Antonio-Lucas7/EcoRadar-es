console.log("EcoRadar iniciado com sucesso!");

const botoes = document.querySelectorAll("button");

botoes.forEach((botao) => {

  botao.addEventListener("mouseenter", () => {
    botao.style.opacity = "0.9";
  });

  botao.addEventListener("mouseleave", () => {
    botao.style.opacity = "1";
  });

});