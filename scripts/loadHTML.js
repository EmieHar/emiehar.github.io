// Fonction pour inclure le contenu HTML à partir des fichiers externes
function includeHTML(callback) {
    // Sélectionne tous les éléments ayant l'attribut 'data-include'
    const elements = document.querySelectorAll('[data-include]');
    // Compteur pour suivre le nombre d'éléments à inclure
    let count = elements.length;

    // Parcourt chaque élément trouvé
    elements.forEach(el => {
        // Récupère le contenu du fichier spécifié dans l'attribut 'data-include'
        fetch(el.getAttribute('data-include'))
            .then(response => response.text()) // Convertit la réponse en texte
            .then(data => {
                // Remplace l'élément actuel par le contenu récupéré
                el.outerHTML = data;
                // Décrémente le compteur après chaque inclusion
                count--;

                // Si tous les éléments sont inclus, exécute le callback
                if (count === 0) {
                    // Déclenche un événement custom pour indiquer que les partials sont chargés
                    document.dispatchEvent(new Event('partialsLoaded'));
                    callback();
                }
            });
    });
}

// Ajoute un écouteur d'événement pour exécuter le script une fois que le DOM est entièrement chargé
document.addEventListener("DOMContentLoaded", () => {
    // Appelle la fonction includeHTML et passe une fonction de rappel
    includeHTML(() => {
        // La fonction de rappel est appelée une fois que toutes les inclusions sont terminées
        // Appelle la fonction main() pour exécuter le reste du script principal
        main();
    });

    // Écouteur pour l'événement custom 'partialsLoaded'
    document.addEventListener("partialsLoaded", function() {
        const header = document.getElementById('header');
        const bodyClass = document.body.className;

        if (bodyClass === 'home') {
            header.classList.remove('header__pages');
        } else {
            header.classList.add('header__pages');
        }
    });
});
