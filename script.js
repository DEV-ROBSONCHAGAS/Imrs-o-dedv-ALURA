let cardContainer = document.querySelector(".card-container");
let dados = [];

async function IniciarBusca() {
    // Pega o valor do input e converte para minúsculas para busca case-insensitive
    const termoBusca = document.querySelector('input[type="text"]').value.toLowerCase();

    // Limpa os cards anteriores antes de uma nova busca
    cardContainer.innerHTML = "";

    let resposta = await fetch("data.json");
    dados = await resposta.json();

    // Filtra os dados com base no termo de busca
    const resultados = dados.filter(dado => dado.nome.toLowerCase().includes(termoBusca));

    renderizarCards(resultados);
}
function renderizarCards(dados) {
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.ano}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank" >nossa historia</a>
        `

        cardContainer.appendChild(article);
    }

}   
