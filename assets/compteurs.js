// Démonstration des compteurs Family+ : rien n'est enregistré ni envoyé.
document.querySelectorAll(".compteur").forEach((ligne) => {
  const total = ligne.querySelector("output");
  ligne.addEventListener("click", (e) => {
    const bouton = e.target.closest("button");
    if (!bouton) return;
    total.value = Math.max(0, Number(total.value) + Number(bouton.dataset.pas));
    ligne.querySelector(".qui").textContent = "vous";
  });
});
