// Mode clair / sombre
const bouton = document.getElementById("theme");

bouton.addEventListener("click", () => {
  const sombre = document.body.classList.toggle("sombre");
  bouton.textContent = sombre ? "Mode clair" : "Mode sombre";
});

// Année automatique dans le pied de page
document.getElementById("annee").textContent = new Date().getFullYear();
