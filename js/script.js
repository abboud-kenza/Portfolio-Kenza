
// Menu mobile
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Fermer le menu après avoir choisi une section
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// Afficher l'année actuelle
document.getElementById("year").textContent = new Date().getFullYear();

// Charger les projets depuis le fichier JSON

async function afficherProjets() {
    const conteneur = document.getElementById("projects-container");

    try {
        const reponse = await fetch("data/projets.json");

        if (!reponse.ok) {
            throw new Error("Impossible de charger le fichier JSON.");
        }

        const projets = await reponse.json();

        conteneur.innerHTML = "";

        // Regrouper les projets par catégorie
        const categories = {};

        projets.forEach(function (projet) {
            if (!categories[projet.categorie]) {
                categories[projet.categorie] = [];
            }

            categories[projet.categorie].push(projet);
        });

        // Afficher chaque catégorie séparément
        for (const categorie in categories) {
            const section = document.createElement("div");
            section.className = "project-category-section";

            const titreCategorie = document.createElement("h3");
            titreCategorie.className = "category-title";
            titreCategorie.textContent = categorie;

            const grille = document.createElement("div");
            grille.className = "projects-grid";

            categories[categorie].forEach(function (projet) {
                const carte = document.createElement("article");
                carte.className = "project-card";

                const titre = document.createElement("h3");
                titre.textContent = projet.titre;

                const description = document.createElement("p");
                description.textContent = projet.description;

                const technologies = document.createElement("p");
                technologies.textContent =
                    "Technologies : " + projet.technologies;

                carte.appendChild(titre);
                carte.appendChild(description);
                carte.appendChild(technologies);

                grille.appendChild(carte);
            });

            section.appendChild(titreCategorie);
            section.appendChild(grille);

            conteneur.appendChild(section);
        }

    } catch (erreur) {
        conteneur.innerHTML =
            "<p>Erreur lors du chargement des projets.</p>";

        console.error(erreur);
    }
}

afficherProjets();


// Traduction français / anglais
let langueActuelle = "fr";

const languageButton = document.getElementById("language-button");

languageButton.addEventListener("click", function () {
    langueActuelle = langueActuelle === "fr" ? "en" : "fr";

    document.querySelectorAll("[data-fr][data-en]").forEach(function (element) {
        element.textContent = element.getAttribute("data-" + langueActuelle);
    });

    document.documentElement.lang = langueActuelle;
    languageButton.textContent = langueActuelle === "fr" ? "EN" : "FR";
});
