const form = document.querySelector("#search-form");
const input = document.querySelector("#search-input");
const providerButton = document.querySelector("#provider-button");
const providerMenu = document.querySelector("#provider-menu");
const providerName = document.querySelector("#provider-name");
const providerIcon = document.querySelector("#provider-icon");
const footerProvider = document.querySelector("#footer-provider");
const installButton = document.querySelector("#install-button");
const providerOptions = [...providerMenu.querySelectorAll("[data-provider]")];
const typeButtons = [...document.querySelectorAll(".type-button")];
const topicCards = [...document.querySelectorAll(".topic-card")];

const providers = {
  duckduckgo: {
    name: "DuckDuckGo",
    icon: "D",
    searchUrl: "https://duckduckgo.com/",
    categoryParameter: "ia",
    categories: { web: "web", images: "images", news: "news", videos: "videos" },
  },
  google: {
    name: "Google",
    icon: "G",
    searchUrl: "https://www.google.com/search",
    categoryParameter: "tbm",
    categories: { web: "", images: "isch", news: "nws", videos: "vid" },
  },
};

let selectedProvider = "duckduckgo";
let selectedType = "web";
let installPrompt;

if ("serviceWorker" in navigator && window.isSecureContext) {
  navigator.serviceWorker.register("./sw.js").catch((error) => {
    console.error("Could not register the offline app support.", error);
  });
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
  if (!installPrompt) return;
  await installPrompt.prompt();
  installPrompt = null;
  installButton.hidden = true;
});

window.addEventListener("appinstalled", () => {
  installPrompt = null;
  installButton.hidden = true;
});

function chooseProvider(providerKey) {
  const provider = providers[providerKey];
  if (!provider) return;

  selectedProvider = providerKey;
  providerName.textContent = provider.name;
  footerProvider.textContent = provider.name;
  providerIcon.textContent = provider.icon;
  providerIcon.className = `provider-icon ${providerKey === "google" ? "google-icon" : ""}`;

  providerOptions.forEach((option) => {
    option.setAttribute("aria-checked", String(option.dataset.provider === providerKey));
  });
}

function openSearch(query) {
  const provider = providers[selectedProvider];
  const url = new URL(provider.searchUrl);
  url.searchParams.set("q", query);

  const category = provider.categories[selectedType];
  if (category) url.searchParams.set(provider.categoryParameter, category);

  window.open(url.toString(), "_blank", "noopener,noreferrer");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = input.value.trim();
  if (!query) {
    input.focus();
    return;
  }
  openSearch(query);
});

providerButton.addEventListener("click", () => {
  const isExpanded = providerButton.getAttribute("aria-expanded") === "true";
  providerButton.setAttribute("aria-expanded", String(!isExpanded));
  providerMenu.hidden = isExpanded;
  if (!isExpanded) providerOptions[0].focus();
});

providerOptions.forEach((option) => {
  option.addEventListener("click", () => {
    chooseProvider(option.dataset.provider);
    providerMenu.hidden = true;
    providerButton.setAttribute("aria-expanded", "false");
    providerButton.focus();
  });
});

document.addEventListener("click", (event) => {
  if (!providerMenu.hidden && !providerMenu.contains(event.target) && !providerButton.contains(event.target)) {
    providerMenu.hidden = true;
    providerButton.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !providerMenu.hidden) {
    providerMenu.hidden = true;
    providerButton.setAttribute("aria-expanded", "false");
    providerButton.focus();
  }

  if (event.key === "/" && document.activeElement !== input && !event.metaKey && !event.ctrlKey && !event.altKey) {
    event.preventDefault();
    input.focus();
  }
});

typeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedType = button.dataset.type;
    typeButtons.forEach((typeButton) => {
      const isActive = typeButton === button;
      typeButton.classList.toggle("active", isActive);
      typeButton.setAttribute("aria-pressed", String(isActive));
    });
    input.focus();
  });
});

topicCards.forEach((card) => {
  card.addEventListener("click", () => {
    input.value = card.dataset.query;
    openSearch(card.dataset.query);
  });
});

document.querySelector("#focus-search").addEventListener("click", (event) => {
  event.preventDefault();
  input.focus();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

input.focus({ preventScroll: true });
