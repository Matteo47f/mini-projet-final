const btn = document.getElementById("btn");
const code = document.getElementById("code");
const colors = document.getElementById("colors");

// Quand on clique sur le bouton
btn.addEventListener("click", function () {

  // Génération d’une couleur aléatoire
    let color = "#";
    let letters = "0123456789ABCDEF";

    for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
    }

  // Changer le fond
    document.body.style.backgroundColor = color;

  // Afficher le code couleur
    code.textContent = color;

  // Créer une couleur dans l’historique
    let div = document.createElement("div");
    div.style.backgroundColor = color;

  // Cliquer sur une couleur de l’historique
    div.addEventListener("click", function () {
    document.body.style.backgroundColor = color;
    code.textContent = color;
    });

    colors.appendChild(div);
});
