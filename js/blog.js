/** @format */

// Blog interactions: menu mobile, filtro por categoria e validação do formulário
(function () {
  const menuBtn = document.getElementById("blogMenuBtn");
  const nav = document.getElementById("blogNav");
  const yearEl = document.getElementById("ano");
  const subscribeForm = document.getElementById("subscribeForm");
  const formMessage = document.getElementById("formMessage");

  // Ano no rodapé
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ===== Likes e Comentários por CARD (persistentes) =====
  function initCardLikes() {
    document.querySelectorAll('.card-like-btn[data-like-key]').forEach((btn) => {
      const key = btn.getAttribute('data-like-key');
      const countEl = btn.querySelector('.like-count');
      if (!key || !countEl) return;
      const storageKey = `card:likes:${key}`;
      const saved = parseInt(localStorage.getItem(storageKey) || '0', 10);
      countEl.textContent = String(saved);
      btn.addEventListener('click', () => {
        const curr = parseInt(localStorage.getItem(storageKey) || '0', 10) + 1;
        localStorage.setItem(storageKey, String(curr));
        countEl.textContent = String(curr);
        btn.classList.add('liked');
      });
    });
  }

  function renderCardComments(listEl, comments) {
    listEl.innerHTML = comments.map(c => `
      <li class="comment-item">
        <div class="meta">${c.nome} — <span>${new Date(c.data).toLocaleString('pt-BR')}</span></div>
        <div class="text">${(c.mensagem || '').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
      </li>
    `).join('');
  }

  function initCardComments() {
    document.querySelectorAll('.card-comment-form[data-comments-key]').forEach((form) => {
      const key = form.getAttribute('data-comments-key');
      const storageKey = `card:comments:${key}`;
      const listEl = form.parentElement?.querySelector('.comment-list');
      if (!key || !listEl) return;

      // Carrega existentes
      let comments = [];
      try {
        comments = JSON.parse(localStorage.getItem(storageKey) || '[]');
        if (!Array.isArray(comments)) comments = [];
      } catch { comments = []; }
      renderCardComments(listEl, comments);

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nome = form.nome?.value?.trim();
        const mensagem = form.mensagem?.value?.trim();
        if (!nome || !mensagem) return;
        const entry = { nome, mensagem, data: Date.now() };
        comments.push(entry);
        localStorage.setItem(storageKey, JSON.stringify(comments));
        renderCardComments(listEl, comments);
        form.reset();
      });
    });
  }

  // Inicializa widgets por card
  initCardLikes();
  initCardComments();

  // Menu mobile
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuBtn.classList.toggle("active", isOpen);
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    // Abre o menu por padrão em telas pequenas para garantir que os botões fiquem visíveis
    if (window.innerWidth <= 720) {
      nav.classList.add("open");
      menuBtn.classList.add("active");
      menuBtn.setAttribute("aria-expanded", "true");
    }

    // Opcional: ao redimensionar para telas maiores, garantir estado consistente
    window.addEventListener("resize", () => {
      if (window.innerWidth > 720 && nav.classList.contains("open")) {
        nav.classList.remove("open");
        menuBtn.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // ===== Contador de visualizações por artigo =====
  function normalizeHref(href) {
    // Normaliza qualquer href (absoluto ou relativo) para uma chave estável
    try {
      const a = document.createElement("a");
      a.href = href;
      // Usa href absoluto completo para distinguir fontes externas
      return a.href;
    } catch (_) {
      return href || "";
    }
  }

  function viewsKeyForHref(href) {
    const keyHref = normalizeHref(href);
    return `views:url:${keyHref}`;
  }

  function getViewsForHref(href) {
    const key = viewsKeyForHref(href);
    return parseInt(localStorage.getItem(key) || "0", 10);
  }

  function incrementViewsForHref(href) {
    const key = viewsKeyForHref(href);
    const curr = parseInt(localStorage.getItem(key) || "0", 10);
    localStorage.setItem(key, String(curr + 1));
  }

  // Se estamos em uma página de artigo, incrementa a visualização
  const isArticlePage = document.querySelector(".article-main");
  if (isArticlePage) {
    const pageHref = window.location.href;
    incrementViewsForHref(pageHref);
  }

  // Se estamos na listagem do blog, atualiza a caixa "Mais Vistos" do painel lateral
  // Sem reordenar, apenas atualiza os números dos seus artigos do próprio blog.
  function updatePopularViewsFromSidebar() {
    const popular = document.querySelector(".widget-popular .popular-list");
    if (!popular) return;
    popular.querySelectorAll("li").forEach((li) => {
      const link = li.querySelector("a");
      const viewsSpan = li.querySelector(".views");
      if (!link || !viewsSpan) return;
      const absHref = normalizeHref(link.getAttribute("href"));
      const count = getViewsForHref(absHref);
      viewsSpan.textContent = String(count);
    });
  }
  updatePopularViewsFromSidebar();

  // Exibe contador de visualizações em cada card
  function updateCardViewsBadge(card) {
    const mainLink = card.querySelector(
      ".post-readmore[href], .post-thumb[href]"
    );
    const href = mainLink?.getAttribute("href");
    if (!href) return;
    const count = getViewsForHref(href);
    let badge = card.querySelector(".views-badge");
    if (!badge) {
      badge = document.createElement("span");
      badge.className = "views-badge";
      // posiciona no canto inferior direito da área de conteúdo
      const content = card.querySelector(".post-content") || card;
      content.appendChild(badge);
    }
    badge.textContent = `${count} visualizações`;
  }

  function updateAllCardsViewsBadges() {
    document.querySelectorAll(".post-card").forEach(updateCardViewsBadge);
  }
  updateAllCardsViewsBadges();

  // Animação suave ao pairar sobre cards (usa CSS para transform/box-shadow).
  // Aqui garantimos foco/teclado com classe.
  document.querySelectorAll(".post-card").forEach((card) => {
    card.addEventListener("focusin", () => card.classList.add("hover"));
    card.addEventListener("focusout", () => card.classList.remove("hover"));

    // Torna o card inteiro clicável (se clicar fora dos links internos)
    card.addEventListener("click", (e) => {
      const target = e.target;
      // Se já clicou em um link ou botão, não interfere
      if (target.closest("a, button, input, textarea, select, label")) return;
      const mainLink = card.querySelector(
        ".post-readmore[href], .post-thumb[href]"
      );
      if (mainLink && mainLink.getAttribute("href")) {
        // Incrementa view para o destino principal do card
        incrementViewsForHref(mainLink.getAttribute("href"));
        updatePopularViewsFromSidebar();
        updateAllCardsViewsBadges();
        const href = mainLink.getAttribute("href");
        const targetAttr = mainLink.getAttribute("target") || "_self";
        window.open(href, targetAttr);
      }
    });
  });

  // Garante que cliques nos links internos não sejam capturados pelo card
  document
    .querySelectorAll(".post-readmore[href], .post-thumb[href]")
    .forEach((a) => {
      a.addEventListener("click", (e) => {
        // Permite a navegação padrão do link e evita que o handler do card interfira
        e.stopPropagation();
        // Incrementa view para o link clicado
        const href = a.getAttribute("href");
        if (href) {
          incrementViewsForHref(href);
          updatePopularViewsFromSidebar();
          updateAllCardsViewsBadges();
        }
      });
    });

  // ===== Likes e Comentários nas páginas de artigo =====
  const likeBtn = document.getElementById("likeBtn");
  const likeCountEl = document.getElementById("likeCount");
  const commentForm = document.getElementById("commentForm");
  const commentList = document.getElementById("commentList");
  const commentError = document.getElementById("commentError");

  function articleKey(suffix) {
    // usa o path para diferenciar artigos
    const path = window.location.pathname.replace(/\\/g, "/");
    return `${suffix}:${path}`;
  }

  // Likes
  if (likeBtn && likeCountEl) {
    const likedKey = articleKey("liked");
    const countKey = articleKey("likes");

    let liked = localStorage.getItem(likedKey) === "1";
    let count = parseInt(localStorage.getItem(countKey) || "0", 10);

    const updateLikeUI = () => {
      likeBtn.classList.toggle("liked", liked);
      likeBtn.setAttribute("aria-pressed", liked ? "true" : "false");
      likeCountEl.textContent = String(count);
    };

    updateLikeUI();

    likeBtn.addEventListener("click", () => {
      if (liked) {
        // descurtir
        liked = false;
        count = Math.max(0, count - 1);
      } else {
        liked = true;
        count += 1;
      }
      localStorage.setItem(likedKey, liked ? "1" : "0");
      localStorage.setItem(countKey, String(count));
      updateLikeUI();
    });
  }

  // Comentários
  function renderComments(items) {
    if (!commentList) return;
    commentList.innerHTML = "";
    items.forEach((c) => {
      const li = document.createElement("li");
      li.className = "comment-item";
      const meta = document.createElement("div");
      meta.className = "meta";
      const date = new Date(c.date || Date.now());
      meta.textContent = `${
        c.name || "Anônimo"
      } • ${date.toLocaleDateString()}`;
      const text = document.createElement("div");
      text.className = "text";
      text.textContent = c.text || "";
      li.appendChild(meta);
      li.appendChild(text);
      commentList.appendChild(li);
    });
  }

  if (commentForm && commentList) {
    const commentsKey = articleKey("comments");
    let comments = [];
    try {
      comments = JSON.parse(localStorage.getItem(commentsKey) || "[]");
    } catch (_) {
      comments = [];
    }

    renderComments(comments);

    commentForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (commentError) commentError.textContent = "";
      const name = (document.getElementById("cName")?.value || "").trim();
      const text = (document.getElementById("cText")?.value || "").trim();
      if (!name || !text) {
        if (commentError)
          commentError.textContent = "Informe seu nome e um comentário.";
        return;
      }
      const entry = { name, text, date: Date.now() };
      comments.push(entry);
      localStorage.setItem(commentsKey, JSON.stringify(comments));
      renderComments(comments);
      commentForm.reset();
    });
  }

  // Filtro por categoria (menu superior e links rápidos)
  function filterByCategory(cat) {
    const cards = document.querySelectorAll(".post-card");
    let visibleCount = 0;
    cards.forEach((card) => {
      const c = card.getAttribute("data-category");
      const show = !cat || c === cat;
      card.style.display = show ? "" : "none";
      if (show) visibleCount++;
    });

    // Realça link ativo
    document.querySelectorAll("[data-category]").forEach((a) => {
      if (a.tagName.toLowerCase() === "a") {
        a.classList.toggle("active", a.getAttribute("data-category") === cat);
      }
    });

    // Empty state
    const empty = document.getElementById("postsEmptyState");
    if (empty) {
      empty.hidden = visibleCount > 0;
    }
  }

  document.querySelectorAll("[data-category]").forEach((link) => {
    link.addEventListener("click", (e) => {
      // permite que os links de post reais funcionem se tiverem href diferente de '#'
      const href = link.getAttribute("href");
      if (href === "#" || href === "" || href === null) {
        e.preventDefault();
      }
      const cat = link.getAttribute("data-category");
      filterByCategory(cat);
      // fecha o menu no mobile
      if (nav && nav.classList.contains("open")) {
        nav.classList.remove("open");
        menuBtn?.classList.remove("active");
        menuBtn?.setAttribute("aria-expanded", "false");
      }
    });
  });

  // Filtro inicial via query string (?cat=noticias|reviews|livros|outros)
  try {
    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get("cat");
    if (initialCat) {
      filterByCategory(initialCat);
    } else {
      // Garante empty-state correto ao carregar sem filtro
      filterByCategory(null);
    }
  } catch (_) {
    // ignora caso URLSearchParams não esteja disponível
  }

  // Animação suave ao pairar sobre cards (usa CSS para transform/box-shadow).
  // Aqui garantimos foco/teclado com classe.
  document.querySelectorAll(".post-card").forEach((card) => {
    card.addEventListener("focusin", () => card.classList.add("hover"));
    card.addEventListener("focusout", () => card.classList.remove("hover"));

    // Torna o card inteiro clicável (se clicar fora dos links internos)
    card.addEventListener("click", (e) => {
      const target = e.target;
      // Se já clicou em um link ou botão, não interfere
      if (target.closest("a, button, input, textarea, select, label")) return;
      const mainLink = card.querySelector(
        ".post-readmore[href], .post-thumb[href]"
      );
      if (mainLink && mainLink.getAttribute("href")) {
        // Incrementa view para o destino principal do card
        incrementViewsForHref(mainLink.getAttribute("href"));
        rebuildPopularFromCards();
        const href = mainLink.getAttribute("href");
        const targetAttr = mainLink.getAttribute("target") || "_self";
        window.open(href, targetAttr);
      }
    });
  });

  // Garante que cliques nos links internos não sejam capturados pelo card
  document
    .querySelectorAll(".post-readmore[href], .post-thumb[href]")
    .forEach((a) => {
      a.addEventListener("click", (e) => {
        // Permite a navegação padrão do link e evita que o handler do card interfira
        e.stopPropagation();
        // Incrementa view para o link clicado
        const href = a.getAttribute("href");
        if (href) {
          incrementViewsForHref(href);
          rebuildPopularFromCards();
        }
      });
    });

  // Validação simples do formulário
  if (subscribeForm) {
    subscribeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      formMessage.textContent = "";
      const nome = subscribeForm.nome?.value?.trim();
      const email = subscribeForm.email?.value?.trim();

      if (!nome || !email) {
        formMessage.textContent = "Por favor, preencha nome e e-mail.";
        formMessage.style.color = "#ff4d4f";
        return;
      }

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailOk) {
        formMessage.textContent = "Digite um e-mail válido.";
        formMessage.style.color = "#ffad14";
        return;
      }

      // Sucesso (mock)
      formMessage.textContent = "Obrigado! Você foi inscrito(a).";
      formMessage.style.color = "#52c41a";
      subscribeForm.reset();
    });
  }
})();
