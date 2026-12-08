const bouton = document.getElementById("theme"); // Récupère le bouton de thème
bouton.addEventListener("click", () => { // Réagit au clic
  const sombre = document.body.classList.toggle("sombre"); // Active ou retire le mode sombre
  bouton.textContent = sombre ? "Mode clair" : "Mode sombre"; // Met à jour le texte
}); // Fin de la réaction au clic
document.getElementById("annee").textContent = new Date().getFullYear(); // Affiche l’année actuelle

if (localStorage.getItem("theme") === "sombre") bouton.click(); // Reprend le thème sombre mémorisé
bouton.addEventListener("click", () => { // À chaque clic sur le bouton
  localStorage.setItem("theme", document.body.classList.contains("sombre") ? "sombre" : "clair"); // Mémorise le choix
}); // Fin de la mémorisation
