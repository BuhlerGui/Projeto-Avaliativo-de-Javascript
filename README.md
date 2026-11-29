# Projeto-Avaliativo-de-Javascript
Trabalho com prazo até 04/12/2026 - 23:30
Estrutura do projeto

O projeto tem três arquivos, cada um com uma função:

index.html: estrutura da página, com um cartão para cada calculadora (campos de entrada, botão e área de resultado).
style.css: aparência da página (cores, espaçamento, cartões e botões).
script.js: lógica dos cálculos, com uma função para cada calculadora.
Calculadoras

1. IMC (Índice de Massa Corporal)

Entradas: peso (kg) e altura (m).
Fórmula: IMC = peso / (altura × altura).
Resultado: o valor do IMC e a classificação (abaixo do peso, peso normal, sobrepeso e obesidade graus I, II e III).

2. Taxa Metabólica Basal (TMB)

Entradas: sexo, peso (kg), altura (cm) e idade.
Fórmula de Mifflin-St Jeor:
Homem: 10 × peso + 6,25 × altura − 5 × idade + 5
Mulher: 10 × peso + 6,25 × altura − 5 × idade − 161
Resultado: as calorias que o corpo gasta por dia em repouso (kcal/dia).

3. Salário Líquido

Entrada: salário bruto.
Cálculo: salário bruto − INSS − Imposto de Renda (IRRF), usando as tabelas de 2026.
O INSS é progressivo por faixas (7,5% a 14%), limitado ao teto de R$ 8.475,55.
O IRRF usa a base de cálculo (bruto menos o maior valor entre o INSS e o desconto simplificado de R$ 607,20) e a tabela progressiva. Depois, aplica o redutor da Lei 15.270/2025, que zera o imposto até R$ 5.000 e o reduz gradualmente até R$ 7.350.
Resultado: valor do INSS, valor do IRRF e salário líquido.
Limitação: não considera dependentes, vale-transporte, plano de saúde nem outros descontos.
Conceitos de front end utilizados
Separação entre estrutura (HTML), estilo (CSS) e comportamento (JavaScript).
Captura de valores com document.getElementById e conversão com parseFloat.
Eventos com onclick.
Estruturas de decisão (if / else if) e repetição (for).
Funções reutilizáveis (lerNumero, moeda).
Atualização da página sem recarregar, com textContent e innerHTML.
Formatação de moeda com toLocaleString("pt-BR").
