const convertButton = document.querySelector(".convert-button") /* Seleciona o botão de converter */
const currencySelect = document.querySelector(".currency-select") /* Seleciona o select de moedas */
const currencySelectFrom = document.querySelector(".currency-select-from") /* Seleciona o select de conversão de origem */
const coinSound = document.getElementById("coinSound") /* Seleciona o elemento de áudio da moeda */


function convertValues () { /* Função para converter os valores */
    coinSound.currentTime = 0 /* Reinicia o som do zero */
    coinSound.play() /* Toca o som da moeda */
    
    const inputCurrencyValue = document.querySelector(".input-currency").value /* Seleciona o valor digitado pelo usuário */
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert") /* Seleciona o elemento que exibe o valor convertido */
    const currencyValueFrom = document.getElementById("currency-value-from") /* Seleciona o valor de origem */

    console.log(currencySelect.value) /* Exibe o select no console */
    
    const dolarToday = 5.29 /* Define a cotação do dólar */
    const euroToday = 6.23 /* Define a cotação do euro */
    const libraToday = 7.14 /* Define a cotação da libra */
    const bitcoinToday = 472172.00 /* Define a cotação do bitCoin */

    /* Exibe o valor de origem na mesma moeda selecionada */
    if(currencySelectFrom.value === "real") {
        currencyValueFrom.innerHTML = new Intl.NumberFormat("pt-BR", { 
            style: "currency",
            currency: "BRL"
        }).format(inputCurrencyValue)
    }
    if(currencySelectFrom.value === "dolar") {
        currencyValueFrom.innerHTML = new Intl.NumberFormat("en-US", { 
            style: "currency",
            currency: "USD"
        }).format(inputCurrencyValue)
    }
    if(currencySelectFrom.value === "euro") {
        currencyValueFrom.innerHTML = new Intl.NumberFormat("de-DE", { 
            style: "currency",
            currency: "EUR"
        }).format(inputCurrencyValue)
    }
    if(currencySelectFrom.value === "libra") {
        currencyValueFrom.innerHTML = new Intl.NumberFormat("en-GB", { 
            style: "currency",
            currency: "GBP"
        }).format(inputCurrencyValue)
    }
    if(currencySelectFrom.value === "bitcoin") {
        currencyValueFrom.innerHTML = new Intl.NumberFormat("en-US", { 
            style: "currency",
            currency: "BTC"
        }).format(inputCurrencyValue)
    }

    /* Converte para reais para calcular a conversão final */
    let valueInReais = inputCurrencyValue

    if(currencySelectFrom.value === "dolar") {
        valueInReais = inputCurrencyValue * dolarToday
    }
    if(currencySelectFrom.value === "euro") {
        valueInReais = inputCurrencyValue * euroToday
    }
    if(currencySelectFrom.value === "libra") {
        valueInReais = inputCurrencyValue * libraToday
    }
    if(currencySelectFrom.value === "bitcoin") {
        valueInReais = inputCurrencyValue * bitcoinToday
    }

    /* Converte de real para a moeda de destino */
    if(currencySelect.value === "dolar") { /* Se o valor selecionado for dolar */
        const convertedValue = valueInReais / dolarToday /* Converte para dólar */
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", { /* Formata o valor para dólar americano */
        style: "currency", /* Define o estilo como moeda */
        currency: "USD" /* Define a moeda como dólar americano */
    }).format(convertedValue) /* Formata o valor convertido para dólar */
    }

    if(currencySelect.value === "euro") { /* Se o valor selecionado for euro */
        const convertedValue = valueInReais / euroToday /* Converte para euro */
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", { /* Formata o valor para euro */
        style: "currency", /* Define o estilo como moeda */
        currency: "EUR" /* Define a moeda como euro */
    }).format(convertedValue) /* Formata o valor convertido para euro */
    }

    if(currencySelect.value === "libra") { /* Se o valor selecionado for libra */
        const convertedValue = valueInReais / libraToday /* Converte para libra */
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-GB", { /* Formata o valor para libra */
        style: "currency", /* Define o estilo como moeda */
        currency: "GBP" /* Define a moeda como libra */
    }).format(convertedValue) /* Formata o valor convertido para libra */
    }

    if(currencySelect.value === "bitcoin") { /* Se o valor selecionado for bitCoin */
        const convertedValue = valueInReais / bitcoinToday /* Converte para bitcoin */
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", { /* Formata o valor para bitcoin */
        style: "currency", /* Define o estilo como moeda */
        currency: "BTC" /* Define a moeda como bitcoin */
    }).format(convertedValue) /* Formata o valor convertido para bitcoin */
    }

    if(currencySelect.value === "real") { /* Se o valor selecionado for real */
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", { /* Formata o valor para real */
        style: "currency", /* Define o estilo como moeda */
        currency: "BRL" /* Define a moeda como real */
    }).format(valueInReais) /* Formata o valor convertido para real */
    }
}

    

function changeCurrency () { /* Função para mudar a moeda exibida */
    const currencyName = document.getElementById("currecy-name") /* Seleciona o elemento que exibe o nome da moeda */
    const currencyImages = document.querySelectorAll(".currency-box img") /* Seleciona todas as imagens */
    const currencyImage = currencyImages[1] /* Seleciona a segunda imagem (de baixo) */

    if(currencySelect.value === "dolar") { /* Se o valor selecionado for dolar */
        currencyImage.src = "./assets/dolar.png" /* Muda a imagem para o dólar */
        currencyName.innerHTML = "Dólar" /* Muda o nome para Dólar */
    }

    if(currencySelect.value === "euro") { /* Se o valor selecionado for euro */
        currencyImage.src = "./assets/euro.png" /* Muda a imagem para o euro */
        currencyName.innerHTML = "Euro" /* Muda o nome para Euro */
    }

    if(currencySelect.value === "libra") { /* Se o valor selecionado for libra */
        currencyImage.src = "./assets/libra.png" /* Muda a imagem para a libra */
        currencyName.innerHTML = "Libra" /* Muda o nome para Libra */
    }

    if(currencySelect.value === "bitcoin") { /* Se o valor selecionado for bitCoin */
        currencyImage.src = "./assets/bitcoin.png" /* Muda a imagem para o bitCoin */
        currencyName.innerHTML = "Bitcoin" /* Muda o nome para Bitcoin */
    }

    if(currencySelect.value === "real") { /* Se o valor selecionado for real */
        currencyImage.src = "./assets/real.png" /* Muda a imagem para real */
        currencyName.innerHTML = "Real" /* Muda o nome para Real */
    }

    convertValues() /* Atualiza os valores da conversão */
}

currencySelect.addEventListener("change", changeCurrency) /* Adiciona um evento de mudança ao select, que executa a função changeCurrency */
convertButton.addEventListener("click", convertValues) /* Adiciona um evento de clique ao botão, que executa a função convertValues */

function changeCurrencyFrom () { /* Função para mudar a moeda de origem */
    const currencyImages = document.querySelectorAll(".currency-box img") /* Seleciona todas as imagens */
    const currencyImageFrom = currencyImages[0] /* Seleciona a primeira imagem (de cima) */
    const currencyNameFrom = document.getElementById("currency-name-from") /* Seleciona o nome da moeda de origem */

    if(currencySelectFrom.value === "real") { /* Se o valor selecionado for real */
        currencyImageFrom.src = "./assets/real.png" /* Muda a imagem para real */
        currencyNameFrom.innerHTML = "Real" /* Muda o nome para Real */
    }

    if(currencySelectFrom.value === "dolar") { /* Se o valor selecionado for dolar */
        currencyImageFrom.src = "./assets/dolar.png" /* Muda a imagem para dólar */
        currencyNameFrom.innerHTML = "Dólar" /* Muda o nome para Dólar */
    }

    if(currencySelectFrom.value === "euro") { /* Se o valor selecionado for euro */
        currencyImageFrom.src = "./assets/euro.png" /* Muda a imagem para euro */
        currencyNameFrom.innerHTML = "Euro" /* Muda o nome para Euro */
    }

    if(currencySelectFrom.value === "libra") { /* Se o valor selecionado for libra */
        currencyImageFrom.src = "./assets/libra.png" /* Muda a imagem para libra */
        currencyNameFrom.innerHTML = "Libra" /* Muda o nome para Libra */
    }

    if(currencySelectFrom.value === "bitcoin") { /* Se o valor selecionado for bitcoin */
        currencyImageFrom.src = "./assets/bitcoin.png" /* Muda a imagem para bitcoin */
        currencyNameFrom.innerHTML = "Bitcoin" /* Muda o nome para Bitcoin */
    }

    convertValues() /* Atualiza os valores da conversão */
}


currencySelectFrom.addEventListener("change", changeCurrencyFrom) /* Adiciona um evento de mudança ao select, que executa a função changeCurrencyFrom */