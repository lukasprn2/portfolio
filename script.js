const bouton = document.getElementById("theme"); // Récupère le bouton de thème
bouton.addEventListener("click", () => { // Réagit au clic
  const sombre = document.body.classList.toggle("sombre"); // Active ou retire le mode sombre
  bouton.textContent = sombre ? "Mode clair" : "Mode sombre"; // Met à jour le texte
}); // Fin de la réaction au clic
document.getElementById("annee").textContent = new Date().getFullYear(); // Affiche l’année actuelle
