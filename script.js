const packs = [
  {
    id: "combo-completo",
    name: "Combo Completo",
    category: "combos",
    count: "+800",
    price: "R$ 19,99",
    image: "packs/combo.png",
    buy: "https://mpago.la/2EHo5Nx",
    description: "Todos os packs da Mr FigPack em um único combo.",
    badge: "Mais vendido",
    details: {
      title: "Todos os packs em uma só coleção.",
      intro: "O pacote mais completo da Mr FigPack, feito para quem quer ter uma resposta pronta para qualquer conversa.",
      highlights: ["Dandadan e animes em geral", "Respostas Impertinentes", "Blue Lock, Gojo e Sukuna", "Humor, memes e reações"],
      note: "Acesso vitalício ao conteúdo comprado, com pagamento feito uma única vez."
    }
  },
  {
    id: "respostas-impertinentes",
    name: "Respostas Impertinentes",
    category: "humor",
    count: "+500",
    price: "R$ 14,90",
    image: "packs/respostas.png",
    buy: "https://mpago.la/1puUF7X",
    description: "Respostas atravessadas, ironia e deboche para qualquer conversa.",
    badge: "Favorito",
    details: {
      title: "A resposta certa, no tom errado.",
      intro: "Mais de 500 figurinhas para responder amigos, provocar o grupo e encerrar qualquer assunto com personalidade.",
      highlights: ["Respostas rápidas", "Ironia e deboche", "Memes para grupos", "Reações para o dia a dia"],
      note: "Uma coleção grande para variar as respostas sem repetir sempre as mesmas figurinhas."
    }
  },
  {
    id: "proibido",
    name: "Proibido",
    category: "ousadas",
    count: "+120",
    price: "R$ 14,90",
    image: "packs/proibido.png",
    buy: "https://mpago.la/2PWYqPz",
    description: "Figurinhas sem filtro para os grupos mais íntimos.",
    badge: "+18",
    details: {
      title: "Sem filtro e só para os íntimos.",
      intro: "Uma seleção ousada, feita para conversas adultas e grupos em que a zoeira não tem limite.",
      highlights: ["Conteúdo +18", "Humor sem censura", "Reações ousadas", "Mais de 120 figurinhas"],
      note: "Indicado exclusivamente para maiores de 18 anos e para uso responsável."
    }
  },
  {
    id: "musicas",
    name: "Músicas",
    category: "frases",
    count: "+30",
    price: "R$ 14,90",
    image: "packs/musicas.png",
    buy: "https://mpago.la/23YmnGU",
    description: "Trechos e refrões para responder com a música certa.",
    badge: "Musical",
    details: {
      title: "Quando uma letra diz tudo.",
      intro: "Trechos, refrões e frases musicais transformados em figurinhas para combinar com cada momento da conversa.",
      highlights: ["Trechos marcantes", "Frases românticas", "Respostas musicais", "Mais de 30 figurinhas"],
      note: "Uma seleção compacta para quem sempre encontra uma música para responder."
    }
  },
  {
    id: "animezando",
    name: "Animezando",
    category: "cultura pop",
    count: "+100",
    price: "R$ 9,99",
    image: "packs/animezando.png",
    buy: "https://mpago.la/1UUA26J",
    description: "Memes e reações de vários universos de anime.",
    badge: "Otaku",
    details: {
      title: "Memes de anime para qualquer batalha.",
      intro: "Figurinhas aleatórias de vários animes e de cenas que viraram meme, reunidas no estilo otaku zueiro da Mr FigPack.",
      highlights: ["Vários universos de anime", "Cenas que viraram meme", "Reações otaku", "Mais de 100 figurinhas"],
      note: "Acesso vitalício e pagamento único, como nos packs originais da coleção."
    }
  },
  {
    id: "politicando",
    name: "Politicando",
    category: "humor",
    count: "+25",
    price: "R$ 9,99",
    image: "packs/politicando.png",
    buy: "https://mpago.la/2MhVk6m",
    description: "Memes políticos para notícias, debates e discussões do grupo.",
    badge: "Debate",
    details: {
      title: "A zoeira política atravessa eleições.",
      intro: "Uma coleção de memes políticos para comentar notícias, debates e aquela discussão inevitável do grupo.",
      highlights: ["Memes políticos", "Reações para debates", "Humor para o grupo", "Mais de 25 figurinhas"],
      note: "Acesso vitalício ao pack após a confirmação do pagamento."
    }
  },
  {
    id: "cantadas",
    name: "Cantadas",
    category: "frases",
    count: "+40",
    price: "R$ 9,99",
    image: "packs/cantadas.png",
    buy: "https://mpago.la/2hy4ZWz",
    description: "Cantadas engraçadas para flertar, puxar assunto e mandar indireta.",
    badge: "Flerte",
    details: {
      title: "Do flerte fofo à cantada sem vergonha.",
      intro: "Figurinhas com cantadas engraçadas para quebrar o gelo, puxar assunto e mandar aquela indireta.",
      highlights: ["Cantadas engraçadas", "Flerte e indiretas", "Respostas românticas", "Mais de 40 figurinhas"],
      note: "Compre uma vez e mantenha o acesso ao pack para sempre."
    }
  }
];

const state = { filter: "todos", query: "", activePackId: "combo-completo" };
const grid = document.querySelector("#product-grid");
const emptyState = document.querySelector("#empty-state");
const tabs = document.querySelector("#detail-tabs");
const panelHost = document.querySelector("#detail-panel-host");
const search = document.querySelector("#pack-search");
const filterButtons = [...document.querySelectorAll("[data-filter]")];

function normalize(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
}

function renderCatalog() {
  const query = normalize(state.query.trim());
  const visible = packs.filter((pack) => {
    const categoryMatch = state.filter === "todos" || pack.category === state.filter;
    const text = normalize(`${pack.name} ${pack.category} ${pack.description}`);
    return categoryMatch && (!query || text.includes(query));
  });

  grid.innerHTML = visible.map((pack, index) => `
    <article class="product-card ${index === 0 && state.filter === "todos" && !query ? "featured" : ""}">
      <div class="product-media">
        <span class="product-badge">${pack.badge}</span>
        <img src="${pack.image}" alt="Capa do pack ${pack.name}" loading="lazy">
      </div>
      <div class="product-content">
        <div class="product-meta"><span>${pack.category}</span><span>${pack.count} figurinhas</span></div>
        <h3>${pack.name}</h3>
        <p>${pack.description}</p>
        <div class="product-bottom">
          <span class="product-price">${pack.price}</span>
          <a class="buy-button" href="${pack.buy}" target="_blank" rel="noopener noreferrer">Comprar</a>
        </div>
        <button class="details-link" type="button" data-pack-id="${pack.id}">Ver detalhes do pack <span aria-hidden="true"><i class="bi bi-chevron-down"></i></span></button>
      </div>
    </article>
  `).join("");

  emptyState.hidden = visible.length !== 0;
}

function renderTabs() {
  tabs.innerHTML = packs.map((pack) => `
    <button class="detail-tab ${pack.id === state.activePackId ? "active" : ""}" type="button" role="tab"
      id="detail-tab-${pack.id}" aria-controls="detail-panel-${pack.id}"
      aria-selected="${pack.id === state.activePackId}" tabindex="${pack.id === state.activePackId ? "0" : "-1"}"
      data-tab-id="${pack.id}">${pack.name}</button>
  `).join("");
}

function renderPanel() {
  const pack = packs.find((item) => item.id === state.activePackId) || packs[0];
  panelHost.innerHTML = `
    <article class="detail-panel detail-${pack.id}" role="tabpanel" id="detail-panel-${pack.id}" aria-labelledby="detail-tab-${pack.id}">
      <div class="detail-cover">
        <span class="product-badge">${pack.badge}</span>
        <img src="${pack.image}" alt="Capa do pack ${pack.name}">
        <span class="cover-count">${pack.count}<small>figurinhas</small></span>
      </div>
      <div class="detail-copy">
        <div class="detail-meta"><span>${pack.category}</span><span>Pagamento único</span></div>
        <h3>${pack.details.title}</h3>
        <p>${pack.details.intro}</p>
        <ul>${pack.details.highlights.map((item) => `<li><span aria-hidden="true"><i class="bi bi-check-lg"></i></span>${item}</li>`).join("")}</ul>
        <div class="detail-note"><span aria-hidden="true"><i class="bi bi-info-circle-fill"></i></span><p>${pack.details.note}</p></div>
        <div class="detail-buy-row">
          <div class="price"><small>Pack completo por</small><strong>${pack.price}</strong></div>
          <a class="button primary" href="${pack.buy}" target="_blank" rel="noopener noreferrer">Comprar agora <span><i class="bi bi-arrow-up-right" aria-hidden="true"></i></span></a>
        </div>
        <small class="delivery-copy">Ap&oacute;s a compra, voc&ecirc; receber&aacute; as instru&ccedil;&otilde;es por e-mail. Se preferir, envie o comprovante pelo Instagram ou TikTok.</small>
      </div>
    </article>
  `;
}

function selectPack(id, shouldScroll = false) {
  state.activePackId = id;
  renderTabs();
  renderPanel();
  if (shouldScroll) document.querySelector("#detalhes").scrollIntoView({ behavior: "smooth", block: "start" });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderCatalog();
  });
});

search.addEventListener("input", () => {
  state.query = search.value;
  renderCatalog();
});

grid.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-pack-id]");
  if (trigger) selectPack(trigger.dataset.packId, true);
});

tabs.addEventListener("click", (event) => {
  const tab = event.target.closest("[data-tab-id]");
  if (tab) selectPack(tab.dataset.tabId);
});

tabs.addEventListener("keydown", (event) => {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  const currentIndex = packs.findIndex((pack) => pack.id === state.activePackId);
  let nextIndex = currentIndex;
  if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % packs.length;
  if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + packs.length) % packs.length;
  if (event.key === 'Home') nextIndex = 0;
  if (event.key === 'End') nextIndex = packs.length - 1;
  selectPack(packs[nextIndex].id);
  document.querySelector(`[data-tab-id="${packs[nextIndex].id}"]`).focus();
});

renderCatalog();
renderTabs();
renderPanel();
