document.addEventListener("DOMContentLoaded", function () {
  // Inicializar abas
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");
  const tabIndicator = document.querySelector(".tab-indicator");

  // Ativar primeira aba por padrão
  if (tabButtons.length > 0) {
    // Atualizar indicador
    updateIndicator(tabButtons[0]);

    // Adicionar evento de clique nas abas
    tabButtons.forEach((button) => {
      button.addEventListener("click", function () {
        const targetTab = this.getAttribute("data-tab");

        // Remover classe ativa de todos os botões e painéis
        tabButtons.forEach((btn) => btn.classList.remove("active"));
        tabPanels.forEach((panel) => panel.classList.remove("active"));

        // Adicionar classe ativa ao botão e painel clicado
        this.classList.add("active");
        document.getElementById(targetTab).classList.add("active");

        // Atualizar indicador
        updateIndicator(this);
      });
    });

    // Animar barras de habilidade quando a aba de tecnologias estiver visível
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id === "tecnologias") {
            animateSkillBars();
            observer.unobserve(entry.target); // Parar de observar após a animação
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observar a seção de habilidades e projetos
    const habilidadesSection = document.getElementById("habilidades-projetos");
    if (habilidadesSection) {
      observer.observe(habilidadesSection);
    }
  }

  // Função para atualizar o indicador de aba ativa
  function updateIndicator(activeButton) {
    if (!tabIndicator) return;

    const buttonRect = activeButton.getBoundingClientRect();
    const containerRect = activeButton.parentElement.getBoundingClientRect();

    tabIndicator.style.width = `${buttonRect.width}px`;
    tabIndicator.style.left = `${buttonRect.left - containerRect.left}px`;
  }

  // Função para animar as barras de habilidade
  function animateSkillBars() {
    const skillBars = document.querySelectorAll(".skill-progress");

    skillBars.forEach((bar) => {
      const skillCard = bar.closest(".skill-card");
      const skillLevel = skillCard.getAttribute("data-skill-level");

      // Resetar largura para 0
      bar.style.width = "0";

      // Animar para o nível de habilidade
      setTimeout(() => {
        bar.style.width = `${skillLevel}%`;
      }, 100);
    });
  }

  // Atualizar indicador ao redimensionar a janela
  window.addEventListener("resize", () => {
    const activeButton = document.querySelector(".tab-btn.active");
    if (activeButton) {
      updateIndicator(activeButton);
    }
  });
});
