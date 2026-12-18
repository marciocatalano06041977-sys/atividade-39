document.addEventListener("DOMContentLoaded", () => {
    const produtos = window.THERMOSPICE_PRODUTOS || [];
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const produto = produtos.find((p) => p.id === id) || produtos[0];
    if (!produto) return;

    document.getElementById("bread-nome").textContent = produto.nome;
    document.getElementById("detalhe-img-principal").src = `../../${produto.imagem}`;
    document.getElementById("detalhe-img-principal").alt = produto.nome;
    document.getElementById("detalhe-categoria").textContent = produto.categoria;
    document.getElementById("detalhe-tag").textContent = produto.tag;
    document.getElementById("detalhe-cafeina").textContent = produto.cafeina ? "Contém Cafeína · Até 15h" : "Zero Cafeína · Uso Livre";
    document.getElementById("detalhe-nome").textContent = produto.nome;
    document.getElementById("detalhe-subtitulo").textContent = produto.subtitulo;
    document.getElementById("detalhe-descricao").textContent = produto.descricaoCompleta;
    document.getElementById("detalhe-preco").textContent = window.formatarMoeda(produto.preco);
    document.getElementById("detalhe-parcela").textContent = `ou 3x de ${window.formatarMoeda(produto.preco / 3)} sem juros`;

    document.getElementById("spec-embalagem").textContent = produto.embalagem;
    document.getElementById("spec-ativos").textContent = produto.principiosAtivos.join(", ");
    document.getElementById("spec-intensidade").textContent = produto.intensidade;
    document.getElementById("spec-horario").textContent = produto.horarioIdeal;

    document.getElementById("lista-ingredientes").innerHTML = produto.ingredientes.map((i) => `<li>${i}</li>`).join("");
    document.getElementById("texto-como-usar").textContent = produto.comoUsar;
    document.getElementById("lista-harmonizacao").innerHTML = produto.harmonizacao.map((h) => `<li>${h}</li>`).join("");
    document.getElementById("texto-contra").textContent = produto.contraindicacoes;

    let qtd = 1;
    const qtdEl = document.getElementById("detalhe-qtd");
    document.getElementById("btn-menos").addEventListener("click", () => { if (qtd > 1) qtdEl.textContent = String(--qtd); });
    document.getElementById("btn-mais").addEventListener("click", () => { qtdEl.textContent = String(++qtd); });
    document.getElementById("btn-add-detalhe").addEventListener("click", () => window.adicionarProdutoAoCarrinho(produto.id, qtd, "../../", false));
    document.getElementById("btn-comprar-agora").addEventListener("click", () => window.adicionarProdutoAoCarrinho(produto.id, qtd, "../../", true));

    document.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const tab = btn.dataset.tab;
            document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
            document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tab}`));
        });
    });
});


