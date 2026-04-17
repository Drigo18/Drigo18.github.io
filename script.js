const projetos = [
    { nome: "Landing Page", desc: "Desenvolvida com HTML e CSS.", link: "#" },
    { nome: "Sistema de Cadastro", desc: "CRUD simples em JavaScript.", link: "#" },
    { nome: "App Previsão do Tempo", desc: "Consumo de API REST.", link: "#" }
];

const container = document.getElementById('lista-projetos');

projetos.forEach(projeto => {
    const card = `
        <div class="card-projeto">
            <h3>${projeto.nome}</h3>
            <p>${projeto.desc}</p>
            <a href="${projeto.link}" target="_blank">Ver mais</a>
        </div>
    `;
    container.innerHTML += card;
});