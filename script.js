(function () {
  "use strict";

  const STORAGE_KEY = "pierry-lang";
  const SUPPORTED = ["pt", "en"];
  const btn = document.getElementById("langBtn");

  function getLanguage() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return SUPPORTED.includes(saved) ? saved : "pt";
  }

  let lang = getLanguage();

  function applyLanguage() {
    const isEnglish = lang === "en";

    // Atualiza o idioma do documento.
    document.documentElement.lang = isEnglish ? "en" : "pt-BR";

    // Traduz todos os elementos que possuem data-pt/data-en.
    document.querySelectorAll("[data-pt][data-en]").forEach(function (el) {
      const value = isEnglish ? el.dataset.en : el.dataset.pt;
      if (value !== undefined) {
        el.textContent = value;
      }
    });

    // Traduz título da página.
    const title = document.querySelector("title[data-pt][data-en]");
    if (title) {
      title.textContent = isEnglish ? title.dataset.en : title.dataset.pt;
    }

    // Traduz meta description.
    const description = document.querySelector(
      'meta[name="description"][data-pt-content][data-en-content]'
    );
    if (description) {
      description.setAttribute(
        "content",
        isEnglish
          ? description.dataset.enContent
          : description.dataset.ptContent
      );
    }

    // Atualiza acessibilidade do botão.
    if (btn) {
      btn.textContent = isEnglish ? "PT" : "EN";
      btn.setAttribute(
        "aria-label",
        isEnglish ? "Change language" : "Alterar idioma"
      );
      btn.setAttribute("title", isEnglish ? "Change language" : "Alterar idioma");
    }

    // Mantém a escolha entre páginas e recarregamentos.
    localStorage.setItem(STORAGE_KEY, lang);
  }

  if (btn) {
    btn.addEventListener("click", function () {
      lang = lang === "pt" ? "en" : "pt";
      applyLanguage();
    });
  }

  // Aplica o idioma salvo assim que o DOM estiver disponível.
  applyLanguage();
})();