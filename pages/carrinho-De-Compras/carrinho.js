// Utilitários compartilhados de Carrinho, Renderização de Cards e Notificações

window.ThermospiceApp = (() => {
    const CART_KEY = "thermospice_carrinho_v1";

    const formatarMoeda = (valor) => {
        return Number(valor || 0).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    };

    const obterCarrinho = () => {
        try {
            const raw = localStorage.getItem(CART_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    };

    const salvarCarrinho = (carrinho) => {
        localStorage.setItem(CART_KEY, JSON.stringify(carrinho));
        atualizarBadgeCarrinho();
    };

    const atualizarBadgeCarrinho = () => {
        const badge = document.getElementById("header-cart-badge");
        if (!badge) return;
        const totalItens = obterCarrinho().reduce((acc, item) => acc + (item.quantidade || 0), 0);
        badge.textContent = String(totalItens);
    };

    const mostrarToast = (mensagem) => {
        let toast = document.getElementById("toast-notice");
        if (!toast) {
            toast = document.createElement("div");
            toast.id = "toast-notice";
            toast.className = "toast-notice";
            document.body.appendChild(toast);
        }
        toast.innerHTML = `<span>✓</span><div>${mensagem}</div>`;
        toast.classList.add("show");
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => {
            toast.classList.remove("show");
        }, 3200);
    };

    const adicionarAoCarrinho = (produtoId, quantidade = 1, redirecionar = false) => {
        const produto = (window.THERMOSPICE_PRODUTOS || []).find((p) => p.id === produtoId);
        if (!produto) return;

        const qtd = Math.max(1, Number(quantidade) || 1);
        const carrinho = obterCarrinho();
        const existente = carrinho.find((item) => item.id === produto.id);

        if (existente) {
            existente.quantidade += qtd;
        } else {
            carrinho.push({
                id: produto.id,
                nome: produto.nome,
                peso: produto.peso,
                imagem: produto.imagem,
                preco: produto.preco,
                quantidade: qtd
            });
        }

        salvarCarrinho(carrinho);
        if (redirecionar) {
            window.location.href = "carrinho.html";
        } else {
            mostrarToast(`<strong>${produto.nome}</strong> (${qtd}x) adicionado ao carrinho.`);
        }
    };

    const criarCardProdutoHTML = (produto) => {
        const seloCafeina = produto.cafeina
            ? `<span class="badge badge-alerta">Cafeína · Até 15h</span>`
            : `<span class="badge">Sem Cafeína · Livre</span>`;

        const ativos = produto.principiosAtivos
            .slice(0, 2)
            .map((ativo) => `<span class="badge badge-primaria">${ativo}</span>`)
            .join("");

        return `
            <article class="product-card">
                <a href="detalhes.html?id=${encodeURIComponent(produto.id)}" class="product-thumb" aria-label="Ver detalhes de ${produto.nome}">
                    <img src="${produto.imagem}" alt="Frasco ${produto.nome}" loading="lazy">
                    <span class="product-tag-top">${produto.tag}</span>
                    <span class="product-tag-weight">${produto.peso}</span>
                </a>
                <div class="product-body">
                    <span class="product-category">${produto.categoria}</span>
                    <h3 class="product-title">
                        <a href="detalhes.html?id=${encodeURIComponent(produto.id)}">${produto.nome}</a>
                    </h3>
                    <p class="product-desc">${produto.descricaoCurta}</p>
                    <div class="product-meta">
                        ${ativos}
                        ${seloCafeina}
                    </div>
                    <div class="product-footer">
                        <div class="product-price-row">
                            <span class="product-price">${formatarMoeda(produto.preco)}</span>
                            <span class="product-installment">3x de ${formatarMoeda(produto.preco / 3)}</span>
                        </div>
                        <div class="product-actions">
                            <a href="detalhes.html?id=${encodeURIComponent(produto.id)}" class="btn btn-outline btn-sm">Ver Detalhes</a>
                            <button type="button" class="btn btn-primary btn-sm btn-add-cart" data-product-id="${produto.id}">+ Carrinho</button>
                        </div>
                    </div>
                </div>
            </article>
        `;
    };

    const vincularBotoesCarrinho = (root = document) => {
        root.querySelectorAll(".btn-add-cart").forEach((btn) => {
            if (btn.dataset.bound === "true") return;
            btn.dataset.bound = "true";
            btn.addEventListener("click", () => {
                const id = btn.getAttribute("data-product-id");
                adicionarAoCarrinho(id, 1, false);
            });
        });
    };

    document.addEventListener("DOMContentLoaded", () => {
        atualizarBadgeCarrinho();
    });

    return {
        formatarMoeda,
        obterCarrinho,
        salvarCarrinho,
        atualizarBadgeCarrinho,
        adicionarAoCarrinho,
        criarCardProdutoHTML,
        vincularBotoesCarrinho,
        mostrarToast
    };
})();



