// preços dos combustíveis
const precoGasolina = 8.00;
const precoEtanol = 6.89;
const precoDisel = 7.20;

// função para formatar moeda
const formatarMoeda = (valor) => {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
};

// função principal
const atualizarValor = () => {
    const tipo = document.getElementById("combustivel").value;
    const litrosInput = document.getElementById("litros").value;
    const litros = parseFloat(litrosInput);

    // validações
    if (!tipo) {
        alert("Escolha um tipo de combustível!");
        return;
    }

    if (litrosInput === "") {
        alert("Informe a quantidade de litros!");
        return;
    }

    if (isNaN(litros) || litros <= 0) {
        alert("Digite um valor válido de litros!");
        return;
    }

    let precoPorLitro;

    switch (tipo) {
        case "gasolina":
            precoPorLitro = precoGasolina;
            break;
        case "etanol":
            precoPorLitro = precoEtanol;
            break;
        case "disel":
            precoPorLitro = precoDisel;
            break;
    }

    calcularAbastecimento(precoPorLitro, litros);
};

// cálculo
const calcularAbastecimento = (precoCombustivel, litros) => {
    const valorTotal = precoCombustivel * litros;
    document.getElementById("resultado").textContent = formatarMoeda(valorTotal);
};

// eventos
document.getElementById("combustivel")
    .addEventListener("change", atualizarValor);

document.getElementById("litros")
    .addEventListener("input", atualizarValor);

// evitar recarregar ao pressionar Enter
document.getElementById("formCombustivel")
    .addEventListener("submit", (e) => {
        e.preventDefault();
    });
