const ratesCache = {};

async function fetchRates(baseCurrency) {
  const base = encodeURIComponent(baseCurrency);
  if (ratesCache[base]) {
    return ratesCache[base];
  }

  const response = await fetch(`https://open.er-api.com/v6/latest/${base}`);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();
  if (data.result !== "success" || !data.rates) {
    throw new Error("Resposta inválida da API de câmbio");
  }

  ratesCache[base] = data.rates;
  return data.rates;
}

document.addEventListener("DOMContentLoaded", async () => {
  const fromCurrency = document.getElementById("fromCurrency");
  const toCurrency = document.getElementById("toCurrency");
  const resultEl = document.getElementById("result");

  try {
    const rates = await fetchRates("USD");
    const currencies = Object.keys(rates);

    currencies.forEach((currency) => {
      const option1 = document.createElement("option");
      option1.value = currency;
      option1.text = currency;
      fromCurrency.add(option1);

      const option2 = document.createElement("option");
      option2.value = currency;
      option2.text = currency;
      toCurrency.add(option2);
    });

    fromCurrency.value = "USD";
    if (rates.BRL) {
      toCurrency.value = "BRL";
    }
  } catch (error) {
    console.error("Erro ao carregar moedas:", error);
    resultEl.textContent = "Não foi possível carregar as moedas disponíveis.";
  }
});

async function convertCurrency() {
  const amountRaw = document.getElementById("amount").value;
  const amount = Number.parseFloat(amountRaw);
  const fromCurrency = document.getElementById("fromCurrency").value;
  const toCurrency = document.getElementById("toCurrency").value;
  const resultEl = document.getElementById("result");

  if (!Number.isFinite(amount) || amount <= 0) {
    resultEl.textContent = "Informe um valor numérico maior que zero.";
    return;
  }

  if (!fromCurrency || !toCurrency) {
    resultEl.textContent = "Selecione as moedas para conversão.";
    return;
  }

  resultEl.textContent = "Convertendo...";

  try {
    const rates = await fetchRates(fromCurrency);
    const rate = rates[toCurrency];
    if (typeof rate !== "number") {
      resultEl.textContent = "Taxa de conversão indisponível para esta moeda.";
      return;
    }

    const result = (amount * rate).toFixed(2);
    resultEl.textContent = `${amount} ${fromCurrency} = ${result} ${toCurrency}`;
  } catch (error) {
    console.error("Erro ao converter moeda:", error);
    resultEl.textContent = "Erro ao consultar a cotação. Tente novamente.";
  }
}

window.convertCurrency = convertCurrency;
