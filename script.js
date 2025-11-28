let cardContainer = document.querySelector("#secao-resultados");
let campoBusca = document.querySelector("#campo-busca");
let dados = [];

// Carrega os dados do JSON e exibe todos os cards inicialmente
async function carregarDadosEExibir() {
    try {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
        renderizarCards(dados);
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
        cardContainer.innerHTML = "<p>Ocorreu um erro ao carregar as informações.</p>";
    }
}

// Função chamada pelo botão e pelo input para filtrar os dados
function iniciarBusca() {
    const termoPesquisado = campoBusca.value.toLowerCase();
    const dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoPesquisado) ||
        dado.descricao.toLowerCase().includes(termoPesquisado)
    );
    renderizarCards(dadosFiltrados);
}

function renderizarCards(dadosParaRenderizar) {
    cardContainer.innerHTML = ""; // Limpa os resultados anteriores
    for (let dado of dadosParaRenderizar) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.ano}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>`;
        cardContainer.appendChild(article);
    }
}

// Adiciona um "escutador" para buscar em tempo real enquanto o usuário digita
campoBusca.addEventListener("input", iniciarBusca);

// Chama a função para carregar os dados assim que o script é executado
carregarDadosEExibir();
