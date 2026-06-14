const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

// Au clic sur le bouton, on ouvre / ferme le menu
burger.addEventListener("click", () => menu.classList.toggle("is-open"));

// Quand on clique sur un lien, on referme le menu
menu.querySelectorAll("a").forEach((lien) => {
  lien.addEventListener("click", () => menu.classList.remove("is-open"));
});

const header = document.querySelector(".site-header");
window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 20);
});

const elementsAReveler = document.querySelectorAll(".reveal");

const observateur = new IntersectionObserver(
  (entrees) => {
    entrees.forEach((entree) => {
      if (entree.isIntersecting) {
        entree.target.classList.add("is-visible");
        observateur.unobserve(entree.target); // une seule fois suffit
      }
    });
  },
  { threshold: 0.15 },
);

elementsAReveler.forEach((element) => observateur.observe(element));
