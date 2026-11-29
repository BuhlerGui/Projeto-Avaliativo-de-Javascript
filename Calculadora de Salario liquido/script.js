function lerNumero(id) {
  return parseFloat(document.getElementById(id).value.replace(",", "."));
}

function moeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

/* ---------- IMC ---------- */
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

/* ---------- TMB ---------- */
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

/* ---------- Salário líquido (tabelas 2026) ---------- */
function calcularINSS(bruto) {
  // [limite da faixa, alíquota]
  var faixas = [
    [1621.00, 0.075],
    [2902.84, 0.09],
    [4354.27, 0.12],
    [8475.55, 0.14]
  ];
  var inss = 0;
  var anterior = 0;

  for (var i = 0; i < faixas.length; i++) {
    var limite = faixas[i][0];
    var aliquota = faixas[i][1];
    if (bruto > anterior) {
      inss += (Math.min(bruto, limite) - anterior) * aliquota;
    }
    anterior = limite;
  }
  return inss;
}

function calcularIRRF(bruto, inss) {
  // Base: o maior entre o INSS e o desconto simplificado
  var desconto = Math.max(inss, 607.20);
  var base = bruto - desconto;
  var imposto;

  if (base <= 2428.80) imposto = 0;
  else if (base <= 2826.65) imposto = base * 0.075 - 182.16;
  else if (base <= 3751.05) imposto = base * 0.15 - 394.16;
  else if (base <= 4664.68) imposto = base * 0.225 - 675.49;
  else imposto = base * 0.275 - 908.73;

  // Redutor da Lei 15.270/2025
  var redutor = 0;
  if (bruto <= 5000) redutor = imposto;
  else if (bruto <= 7350) redutor = 978.62 - 0.133145 * bruto;

  imposto = imposto - Math.max(0, redutor);
  return Math.max(0, imposto);
}

function calcularSalario() {
  var bruto = lerNumero("sal-bruto");
  var saida = document.getElementById("sal-resultado");

  if (!(bruto > 0)) {
    saida.textContent = "Informe um salário válido.";
    return;
  }

  var inss = calcularINSS(bruto);
  var irrf = calcularIRRF(bruto, inss);
  var liquido = bruto - inss - irrf;

  saida.innerHTML =
    "INSS: " + moeda(inss) + "<br>" +
    "IRRF: " + moeda(irrf) + "<br>" +
    "<strong>Líquido: " + moeda(liquido) + "</strong>";
}