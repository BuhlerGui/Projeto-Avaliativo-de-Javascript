function lerNumero(id) {
  return parseFloat(document.getElementById(id).value.replace(",", "."));
}

function calcularIMC() {
  var peso = lerNumero("imc-peso");
  var altura = lerNumero("imc-altura");
  var saida = document.getElementById("imc-resultado");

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

function calcularTMB() {
  var sexo = document.getElementById("tmb-sexo").value;
  var peso = lerNumero("tmb-peso");
  var altura = lerNumero("tmb-altura");
  var idade = lerNumero("tmb-idade");
  var saida = document.getElementById("tmb-resultado");

  if (!(peso > 0) || !(altura > 0) || !(idade > 0)) {
    saida.textContent = "Preencha todos os campos com valores válidos.";
    return;
  }

  var tmb = 10 * peso + 6.25 * altura - 5 * idade;
  tmb = sexo === "m" ? tmb + 5 : tmb - 161;

  saida.textContent = "TMB: " + Math.round(tmb) + " kcal/dia";
}