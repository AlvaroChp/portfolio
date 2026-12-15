const languageButton = document.querySelector(".language");
const storageKey = "portfolio-language";
const translations = [];

for (const element of document.querySelectorAll(
  "[data-en], [data-en-label], [data-en-alt]",
)) {
  if (element.dataset.en) {
    const node = [...element.childNodes].find(
      (child) => child.nodeType === Node.TEXT_NODE && child.textContent.trim(),
    );
    const spanish = node.textContent;
    translations.push((english) => {
      node.textContent = english
        ? element.dataset.en + (node.nextSibling ? " " : "")
        : spanish;
    });
  }

  for (const [attribute, key] of [
    ["aria-label", "enLabel"],
    ["alt", "enAlt"],
  ]) {
    const translation = element.dataset[key];
    if (translation) {
      const spanish = element.getAttribute(attribute);
      translations.push((english) => {
        element.setAttribute(attribute, english ? translation : spanish);
      });
    }
  }
}

const spanishTitle = document.title;

function setLanguage(language) {
  const english = language === "en";
  for (const translate of translations) translate(english);
  document.documentElement.lang = language;
  document.title = english
    ? "Álvaro Chillarón Prats | Full-stack web developer"
    : spanishTitle;
  languageButton.textContent = english ? "ES" : "EN";
  languageButton.setAttribute(
    "aria-label",
    english ? "Switch to Spanish" : "Cambiar a inglés",
  );
}

let language = "es";
try {
  if (localStorage.getItem(storageKey) === "en") language = "en";
} catch {
  // The selector also works when storage is unavailable.
}
setLanguage(language);
languageButton.hidden = false;
languageButton.addEventListener("click", () => {
  language = language === "es" ? "en" : "es";
  setLanguage(language);
  try {
    localStorage.setItem(storageKey, language);
  } catch {
    // Keep the selected language for the current page.
  }
});
