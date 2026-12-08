const bouton = document.getElementById("theme"); // Bouton du thème
const langue = document.getElementById("langue"); // Bouton de langue
const textes = document.querySelectorAll("[data-en]"); // Textes à traduire
textes.forEach((t) => (t.dataset.fr = t.textContent)); // Garde le texte français
let anglais = false; // Langue actuelle : français

function texteTheme() { // Écrit le texte du bouton de thème
  const sombre = document.body.classList.contains("sombre"); // Mode sombre actif ?
  if (anglais) bouton.textContent = sombre ? "Light mode" : "Dark mode"; // Version anglaise
  else bouton.textContent = sombre ? "Mode clair" : "Mode sombre"; // Version française
} // Fin de la fonction

function traduire() { // Applique la langue choisie
  textes.forEach((t) => (t.textContent = anglais ? t.dataset.en : t.dataset.fr)); // Change les textes
  document.documentElement.lang = anglais ? "en" : "fr"; // Indique la langue de la page
  document.getElementById("drapeau-en").style.display = anglais ? "none" : "block"; // Drapeau anglais visible en français
  document.getElementById("drapeau-fr").style.display = anglais ? "block" : "none"; // Drapeau français visible en anglais
  langue.setAttribute("aria-label", anglais ? "Passer en français" : "Switch to English"); // Aide à l’accessibilité
  texteTheme(); // Traduit aussi le bouton de thème
} // Fin de la fonction

bouton.addEventListener("click", () => { // Clic sur le thème
  const sombre = document.body.classList.toggle("sombre"); // Change le thème
  localStorage.setItem("theme", sombre ? "sombre" : "clair"); // Mémorise le thème
  texteTheme(); // Met à jour le texte
}); // Fin du clic

langue.addEventListener("click", () => { // Clic sur le drapeau
  anglais = !anglais; // Inverse la langue
  localStorage.setItem("langue", anglais ? "en" : "fr"); // Mémorise la langue
  traduire(); // Traduit la page
}); // Fin du clic

if (localStorage.getItem("theme") === "sombre") document.body.classList.add("sombre"); // Reprend le thème
anglais = localStorage.getItem("langue") === "en"; // Reprend la langue
traduire(); // Affiche la bonne langue au chargement
document.getElementById("annee").textContent = new Date().getFullYear(); // Affiche l’année
