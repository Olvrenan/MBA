document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("imc-form");
  const resultadoDiv = document.getElementById("resultado");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    if (!peso || !altura || peso <= 0 || altura <= 0) {
      resultadoDiv.textContent = "Preencha peso e altura com valores válidos.";
      resultadoDiv.className = "resultado";
      return;
    }

    const imc = peso / (altura * altura);
    const imcFormatado = imc.toFixed(2);

    let classificacao = "";
    let classeCss = "";

    if (imc < 18.5) {
      classificacao = "Magreza";
      classeCss = "magreza";
    } else if (imc >= 18.5 && imc <= 24.9) {
      classificacao = "Normal";
      classeCss = "normal";
    } else if (imc > 24.9 && imc <= 30) {
      classificacao = "Sobrepeso";
      classeCss = "sobrepeso";
    } else {
      classificacao = "Obesidade";
      classeCss = "obesidade";
    }

    resultadoDiv.className = `resultado ${classeCss}`;
    resultadoDiv.innerHTML = `
      Seu IMC é <span class="valor">${imcFormatado}</span><br>
      Classificação: <span class="classificacao">${classificacao}</span>
    `;
  });
});