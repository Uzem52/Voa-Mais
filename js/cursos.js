const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    navigation.classList.toggle("is-open", !isOpen);
    menuButton.innerHTML = `<svg class="icon"><use href="#${isOpen ? "i-menu" : "i-close"}"/></svg>`;
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a") && navigation.classList.contains("is-open")) {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
      menuButton.innerHTML = '<svg class="icon"><use href="#i-menu"/></svg>';
    }
  });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = new Date().getFullYear();

document.querySelectorAll(".course-logo").forEach((logo) => {
  const image = logo.querySelector("img");
  if (!image) return;

  const showFallback = () => {
    image.hidden = true;
    if (!logo.querySelector(".course-logo-text")) {
      const fallback = document.createElement("span");
      fallback.className = "course-logo-text";
      fallback.textContent = logo.getAttribute("aria-label") || "Instituição";
      logo.append(fallback);
    }
  };

  image.addEventListener("error", showFallback);
  if (image.complete && image.naturalWidth === 0) showFallback();
});
