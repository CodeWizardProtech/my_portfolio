/** @format */

// Function to animate skill bars
function animateSkillBars() {
  const skillBars = document.querySelectorAll(".skill-progress");
  const skillPercentages = document.querySelectorAll(".skill-percentage");

  skillBars.forEach((bar, index) => {
    const targetWidth = bar.getAttribute("data-width");
    let currentWidth = 0;
    const increment = targetWidth / 50; // Adjust speed of animation

    const animate = () => {
      if (currentWidth < targetWidth) {
        currentWidth += increment;
        if (currentWidth > targetWidth) currentWidth = targetWidth;

        bar.style.width = `${currentWidth}%`;
        skillPercentages[index].textContent = `${Math.round(currentWidth)}%`;

        // Add color transition based on progress
        if (currentWidth < 40) {
          bar.style.backgroundColor = "#ff4d4f"; // Red for low skill
        } else if (currentWidth < 70) {
          bar.style.backgroundColor = "#faad14"; // Orange for medium skill
        } else {
          bar.style.backgroundColor = "#52c41a"; // Green for high skill
        }

        requestAnimationFrame(animate);
      }
    };

    animate();
  });
}

// Function to check if skills tab is visible
function checkSkillsTabVisibility() {
  const skillsTab = document.getElementById("habilidades");
  const tabButtons = document.querySelectorAll(".resume-tabs .tab-btn");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.getAttribute("data-tab") === "habilidades") {
        // Small delay to ensure the tab is visible before animating
        setTimeout(animateSkillBars, 300);
      }
    });
  });
}

// Typing Animation - Máquina de Estados Estável
function initTypingAnimation() {
  const textElement = document.getElementById("typing-dynamic");
  if (!textElement) return;

  const words = ["Analista/Dados", "Ciência/Dados", "Desenvolvedor"];
  let wordIndex = 0;
  let charIndex = 0;
  let state = "typing";

  function animate() {
    const currentWord = words[wordIndex];

    switch (state) {
      case "typing":
        textElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex >= currentWord.length) {
          state = "pauseAfterTyping";
          setTimeout(animate, 1500);
        } else {
          setTimeout(animate, 120);
        }
        break;

      case "pauseAfterTyping":
        state = "deleting";
        setTimeout(animate, 100);
        break;

      case "deleting":
        charIndex--;
        textElement.textContent = currentWord.substring(0, charIndex);
        if (charIndex <= 0) {
          state = "pauseAfterDeleting";
          setTimeout(animate, 300);
        } else {
          setTimeout(animate, 80);
        }
        break;

      case "pauseAfterDeleting":
        wordIndex = (wordIndex + 1) % words.length;
        charIndex = 0;
        state = "typing";
        setTimeout(animate, 100);
        break;
    }
  }

  setTimeout(animate, 1000);
}

document.addEventListener("DOMContentLoaded", () => {
  // Initialize typing animation
  initTypingAnimation();
  // Seleciona os elementos principais
  const sections = document.querySelectorAll(".section");
  const navItems = document.querySelectorAll(".nav-item");
  const scrollTopBtn = document.getElementById("scrollToTop");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const sidebar = document.getElementById("sidebar");
  let isScrolling = false;

  // Configuração do IntersectionObserver
  const observerOptions = {
    root: null,
    rootMargin: "-10% 0px -60% 0px", // Ajuste fino para melhor detecção
    threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0],
  };

  // Função para rolar suavemente para uma seção
  const scrollToSection = (element) => {
    const targetId = element.getAttribute("href");
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      // Remove a classe 'active' de todos os itens do menu
      navItems.forEach((item) => item.classList.remove("active"));

      // Adiciona a classe 'active' ao item clicado
      element.classList.add("active");

      // Rola para a seção
      window.scrollTo({
        top: targetSection.offsetTop,
        behavior: "smooth",
      });

      // Atualiza a URL sem recarregar a página
      history.pushState(null, "", targetId);
    }
  };

  // Inicializa o IntersectionObserver para destacar o menu ativo
  const observer = new IntersectionObserver((entries) => {
    let mostVisibleSection = null;
    let maxVisibility = 0;
    let maxRatio = 0;

    entries.forEach((entry) => {
      // Calcula a porcentagem da seção visível na viewport
      const ratio = entry.intersectionRatio;
      const rect = entry.boundingClientRect;
      const viewportHeight = window.innerHeight;
      const visibleHeight =
        Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0);
      const visibleRatio = visibleHeight / viewportHeight;

      // Se a seção estiver mais visível que a atual, atualiza
      if (entry.isIntersecting && visibleRatio > maxRatio) {
        maxRatio = visibleRatio;
        mostVisibleSection = entry.target;
      }
    });

    // Atualiza o menu ativo com base na seção mais visível
    if (mostVisibleSection) {
      const sectionId = mostVisibleSection.id;

      // Remove a classe 'active' de todos os itens primeiro
      navItems.forEach((item) => item.classList.remove("active"));

      // Encontra o link correspondente à seção visível
      const activeLink = Array.from(navItems).find((link) => {
        const href = link.getAttribute("href");
        return href && href.startsWith("#") && href.substring(1) === sectionId;
      });

      if (activeLink) {
        activeLink.classList.add("active");

        // Rola o menu para mostrar o link ativo (apenas se não estiver em um clique)
        if (!isScrolling) {
          const navMenu = document.querySelector(".nav-menu");
          if (navMenu) {
            requestAnimationFrame(() => {
              navMenu.scrollTo({
                top:
                  activeLink.offsetTop -
                  navMenu.offsetHeight / 2 +
                  activeLink.offsetHeight / 2,
                behavior: "smooth",
              });
            });
          }
        }
      }
    }
  }, observerOptions);

  // Observa todas as seções
  sections.forEach((section) => {
    observer.observe(section);
  });

  // Inicializa a verificação de visibilidade das abas de habilidades
  checkSkillsTabVisibility();

  // Efeito de digitação - EXATAMENTE como no exemplo fornecido
  const textEl = document.getElementById("typing-text");

  if (textEl) {
    const texts = ["Analista de Dados", "Cientista de Dados", "Desenvolvedor"];

    let textIndex = 0;
    let charIndex = texts[textIndex].length;
    let deleting = true;

    function animate() {
      const current = texts[textIndex];

      if (deleting) {
        charIndex--;
        textEl.textContent = current.substring(0, charIndex);

        if (charIndex === 0) {
          deleting = false;
          textIndex = (textIndex + 1) % texts.length;
        }
      } else {
        charIndex++;
        textEl.textContent = texts[textIndex].substring(0, charIndex);

        if (charIndex === texts[textIndex].length) {
          deleting = true;
        }
      }

      // Velocidade controlada (mais lenta e elegante)
      setTimeout(animate, deleting ? 130 : 180);
    }

    animate();
  }

  // Scrollspy for navigation - Usando IntersectionObserver para melhor performance
  function updateActiveNav() {
    const observerOptions = {
      root: null, // viewport
      rootMargin: "0px 0px -50% 0px", // ajusta a área de detecção
      threshold: 0.3, // porcentagem visível para ativar
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;

          // Atualiza o menu lateral
          navItems.forEach((link) => {
            const href = link.getAttribute("href");
            if (!href || !href.startsWith("#")) return;

            const linkHref = href.substring(1); // Remove o #

            if (linkHref === sectionId) {
              link.classList.add("active");

              // Rola o menu para mostrar o link ativo
              const navMenu = document.querySelector(".nav-menu");
              if (navMenu) {
                requestAnimationFrame(() => {
                  navMenu.scrollTo({
                    top:
                      link.offsetTop -
                      navMenu.offsetHeight / 2 +
                      link.offsetHeight / 2,
                    behavior: "smooth",
                  });
                });
              }
            } else {
              link.classList.remove("active");
            }
          });
        }
      });
    }, observerOptions);

    // Observa todas as seções
    sections.forEach((section) => {
      observer.observe(section);
    });
  }

  // Smooth scroll for nav links (somente para links internos '#')
  navItems.forEach((link) => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");

      // Permite navegação normal se não for âncora interna
      if (!targetId || !targetId.startsWith("#")) {
        return;
      }

      e.preventDefault();

      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        // Indica que estamos fazendo um clique no menu
        isScrolling = true;

        // Remove a classe 'active' de todos os itens do menu
        navItems.forEach((item) => item.classList.remove("active"));

        // Adiciona a classe 'active' ao item clicado
        this.classList.add("active");

        // Rola suavemente para a seção correspondente
        window.scrollTo({
          top: targetSection.offsetTop,
          behavior: "smooth",
        });

        // Fecha o menu mobile se estiver aberto
        if (sidebar && sidebar.classList.contains("open")) {
          sidebar.classList.remove("open");
          document.body.style.overflow = ""; // Restaura o scroll da página
          if (mobileMenuBtn) mobileMenuBtn.classList.remove("active");
        }

        // Atualiza a URL sem recarregar a página
        history.pushState(null, "", targetId);

        // Reseta a flag após a rolagem
        setTimeout(() => {
          isScrolling = false;
        }, 1000);
      }
    });
  });

  // Scroll to top button
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // Função para lidar com o evento de rolagem
  const handleScroll = () => {
    // Mostra/esconde o botão de voltar ao topo
    if (scrollTopBtn) {
      if (window.scrollY > 200) {
        scrollTopBtn.classList.add("visible");
      } else {
        scrollTopBtn.classList.remove("visible");
      }
    }

    // Otimização de performance para o scroll
    if (!isScrolling) {
      window.requestAnimationFrame(() => {
        // Não precisamos mais chamar updateActiveNav aqui
        // pois o IntersectionObserver já está cuidando disso
        isScrolling = false;
      });
      isScrolling = true;
    }
  };

  // Adiciona o evento de rolagem
  window.addEventListener("scroll", handleScroll);

  // Adiciona um evento de redimensionamento para garantir que o menu seja atualizado
  // quando a janela for redimensionada
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      updateActiveNav();
    }, 250);
  });

  // Mobile menu toggle
  if (mobileMenuBtn && sidebar) {
    mobileMenuBtn.addEventListener("click", () => {
      sidebar.classList.toggle("open");
      mobileMenuBtn.classList.toggle("active");
    });
  }

  // Resume Tabs
  const tabButtons = document.querySelectorAll(".resume-tabs .tab-btn");
  const tabContents = document.querySelectorAll(".resume-content .tab-content");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Deactivate all buttons and content
      tabButtons.forEach((btn) => btn.classList.remove("active"));
      tabContents.forEach((content) => content.classList.remove("active"));

      // Activate the clicked button
      button.classList.add("active");

      // Activate the corresponding content
      const tabId = button.getAttribute("data-tab");
      const activeContent = document.getElementById(tabId);
      if (activeContent) {
        activeContent.classList.add("active");
      }
    });
  });

  // Atualiza a navegação ao carregar a página e após um pequeno atraso
  // para garantir que todos os elementos estejam totalmente carregados
  const initializeNavigation = () => {
    updateActiveNav();
    // Pequeno atraso para garantir que o DOM esteja totalmente pronto
    setTimeout(updateActiveNav, 300);
  };

  // Função para verificar a seção ativa ao carregar a página
  function checkInitialSection() {
    const hash = window.location.hash;
    if (hash) {
      const targetSection = document.querySelector(hash);
      if (targetSection) {
        // Rola para a seção correspondente ao hash da URL
        setTimeout(() => {
          window.scrollTo({
            top: targetSection.offsetTop,
            behavior: "auto",
          });
        }, 100);
      }
    }

    // Inicializa a navegação
    initializeNavigation();
  }

  // Função para verificar a seção ativa ao carregar a página
  function checkInitialSection() {
    // Verifica se há um hash na URL
    const hash = window.location.hash;
    if (hash) {
      const targetSection = document.querySelector(hash);
      if (targetSection) {
        // Rola para a seção correspondente ao hash da URL
        setTimeout(() => {
          window.scrollTo({
            top: targetSection.offsetTop,
            behavior: "auto",
          });

          // Atualiza o menu ativo
          navItems.forEach((item) => {
            const href = item.getAttribute("href");
            if (href === hash) {
              item.classList.add("active");
            } else {
              item.classList.remove("active");
            }
          });
        }, 100);
      }
    } else {
      // Se não houver hash, ativa a primeira seção
      if (sections.length > 0 && navItems.length > 0) {
        const firstSectionId = sections[0].id;
        const firstNavItem = document.querySelector(
          `.nav-item[href="#${firstSectionId}"]`
        );
        if (firstNavItem) {
          firstNavItem.classList.add("active");
        }
      }
    }
  }

  // Função para verificar a seção ativa ao carregar a página
  function checkInitialSection() {
    // Verifica se há um hash na URL
    if (window.location.hash) {
      const targetSection = document.querySelector(window.location.hash);
      if (targetSection) {
        // Rola para a seção correspondente ao hash da URL
        window.scrollTo(0, targetSection.offsetTop);

        // Atualiza o menu ativo
        navItems.forEach((item) => {
          const href = item.getAttribute("href");
          if (href === window.location.hash) {
            item.classList.add("active");
          } else {
            item.classList.remove("active");
          }
        });
      }
    } else if (sections.length > 0) {
      // Se não houver hash, ativa a primeira seção
      const firstSection = sections[0];
      const firstLink = document.querySelector(
        `.nav-item[href="#${firstSection.id}"]`
      );
      if (firstLink) {
        firstLink.classList.add("active");
      }
    }
  }

  // Função para ativar a aba de currículo quando o link do menu for clicado
  function activateCvTab() {
    const cvNavLink = document.querySelector(
      '.nav-item[data-section="curriculo"]'
    );
    if (cvNavLink) {
      cvNavLink.addEventListener("click", function (e) {
        // Encontra o botão da aba "Baixar CV" e simula o clique
        const cvTabButton = document.querySelector(
          '.resume-tabs .tab-btn[data-tab="curriculo"]'
        );
        if (cvTabButton) {
          e.preventDefault();
          // Remove a classe ativa de todos os itens do menu
          document
            .querySelectorAll(".nav-item")
            .forEach((item) => item.classList.remove("active"));
          // Adiciona a classe ativa ao item clicado
          this.classList.add("active");
          // Ativa a aba de currículo
          cvTabButton.click();
          return false;
        }
      });
    }
  }

  // Inicializa a navegação quando o DOM estiver pronto
  if (
    document.readyState === "complete" ||
    document.readyState === "interactive"
  ) {
    // Aguarda um pouco para garantir que o CSS esteja carregado
    setTimeout(checkInitialSection, 100);
    setTimeout(initializeDownloadButton, 200);
    setTimeout(activateCvTab, 300);
  } else {
    window.addEventListener("DOMContentLoaded", () => {
      setTimeout(checkInitialSection, 100);
      setTimeout(initializeDownloadButton, 200);
      setTimeout(activateCvTab, 300);
    });
  }

  // Função para inicializar o botão de download com feedback visual
  function initializeDownloadButton() {
    const downloadBtn = document.getElementById("downloadCvBtn");
    if (!downloadBtn) return;

    const btnText = downloadBtn.querySelector(".btn-text");
    const btnLoader = downloadBtn.querySelector(".btn-loader");
    const downloadStatus = document.getElementById("downloadStatus");

    downloadBtn.addEventListener("click", function (e) {
      // Prevenir o comportamento padrão para controlar manualmente o download
      e.preventDefault();

      // Mostrar estado de carregamento
      btnText.textContent = "Baixando...";
      if (btnLoader) btnLoader.style.display = "inline-flex";
      if (downloadStatus) {
        downloadStatus.textContent = "Preparando seu download...";
        downloadStatus.style.color = "var(--color-accent)";
      }

      // Simular um atraso para mostrar o feedback visual
      setTimeout(() => {
        // Criar um link temporário para o download
        const link = document.createElement("a");
        link.href = this.href;
        link.download = this.download || "Curriculo_Marcos_Roberto.pdf";

        // Disparar o download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Atualizar o feedback
        if (btnText) btnText.textContent = "✓ Download Concluído!";
        if (btnLoader) btnLoader.style.display = "none";
        if (downloadStatus) {
          downloadStatus.textContent = "Obrigado por baixar meu currículo!";
          downloadStatus.style.color = "#4CAF50";
        }

        // Resetar o botão após 3 segundos
        setTimeout(() => {
          if (btnText) btnText.innerHTML = "📄 Baixar Currículo em PDF";
          if (downloadStatus) downloadStatus.textContent = "";
        }, 3000);
      }, 800);
    });
  }

  // Special behavior: open projetos.html when user is on resume 'habilidades' tab
  (function () {
    const projetosNavLink = document.querySelector(
      '.tabs-nav a[href="#projetos"]'
    );
    if (projetosNavLink) {
      projetosNavLink.addEventListener("click", function (e) {
        const habilidadesActive = document.querySelector(
          '.resume-tabs .tab-btn[data-tab="habilidades"].active'
        );
        if (habilidadesActive) {
          e.preventDefault();
          window.location.href = "projetos.html";
        }
        // otherwise allow default anchor behavior (jump to section)
      });
    }
  })();

  // Novo efeito de digitação para "Eu sou Analista/Da"
  const animatedHighlight = document.getElementById("animated-highlight");

  if (animatedHighlight) {
    const text = "Analista/Da";
    let charIndex = 0;

    function typeText() {
      if (charIndex < text.length) {
        animatedHighlight.textContent += text.charAt(charIndex);
        charIndex++;
        setTimeout(typeText, 180); // Velocidade de digitação
      }
    }

    // Inicia a animação após um pequeno atraso
    setTimeout(typeText, 1000);
  }
});
