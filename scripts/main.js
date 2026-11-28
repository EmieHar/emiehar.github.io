function main() {
    /*===== Show Menu =====*/
    const navMenu = document.getElementById('nav-menu'),
        navToggle = document.getElementById('nav-toggle'),
        navClose = document.getElementById('nav-close');

    /*===== Menu Show =====*/
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        });
    }

    /*===== Menu Hidden =====*/
    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    }

    /*===== Change Background Header =====*/
    const bgHeader = () => {
        const header = document.getElementById('header');
        window.scrollY >= 50 ? header.classList.add('bg__header') : header.classList.remove('bg__header');
    };
    window.addEventListener('scroll', bgHeader);

    /*===== Dark/Light Theme =====*/
    const themeButton = document.getElementById('theme-button');
    const darkTheme = 'dark-theme';
    const iconTheme = 'ri-sun-line';

    // Thème précédemment sélectionné (si l'utilisateur l'a sélectionné)
    const selectedTheme = localStorage.getItem('selected-theme');
    const selectedIcon = localStorage.getItem('selected-icon');

    // thème actuel par validation de la classe dark-theme
    const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light';
    const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'ri-moon-line' : 'ri-sun-line';

    // Validation si choix thème
    if (selectedTheme) {
        // Si thème activé, demande pour savoir lequel est activé/désactivé
        document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme);
        themeButton.classList[selectedIcon === 'ri-moon-line' ? 'add' : 'remove'](iconTheme);
    }

    // Activer/Désactiver le thème par le bouton
    themeButton.addEventListener('click', () => {
        // Ajouter/enlever l'icone
        document.body.classList.toggle(darkTheme);
        themeButton.classList.toggle(iconTheme);
        // Sauvegarde du choix du thème
        localStorage.setItem('selected-theme', getCurrentTheme());
        localStorage.setItem('selected-icon', getCurrentIcon());
    });
}
