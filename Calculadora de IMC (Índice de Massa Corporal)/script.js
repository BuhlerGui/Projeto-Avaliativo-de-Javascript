function calcular() {
  var peso = parseFloat(document.getElementById("peso").value.replace(",", "."));
  var altura = parseFloat(document.getElementById("altura").value.replace(",", "."));
  var saida = document.getElementById("resultado");

  if (!(peso > 0) || !(altura > 0)) {
    saida.textContent = "Informe peso e altura válidos.";
    return;
  }

  var imc = peso / (altura * altura);
  var classe;

  if (imc < 18.5) classe = "Abaixo do peso";
  else if (imc < 25) classe = "Peso normal";
  else if (imc < 30) classe = "Sobrepeso";
  else if (imc < 35) classe = "Obesidade grau I";
  else if (imc < 40) classe = "Obesidade grau II";
  else classe = "Obesidade grau III";

  saida.textContent = "IMC: " + imc.toFixed(1).replace(".", ",") + " — " + classe;
}