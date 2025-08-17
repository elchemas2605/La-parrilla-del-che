// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        // Cierra el menú en móvil al hacer clic
        const navList = document.querySelector('.navbar-container ul');
        if(navList.classList.contains('show')) {
            navList.classList.remove('show');
            document.querySelector('.menu-toggle').classList.remove('open');
        }
    });
});

// ===== MENU HAMBURGUESA =====
const menuToggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('.navbar-container ul');

menuToggle.addEventListener('click', () => {
    navList.classList.toggle('show');
    menuToggle.classList.toggle('open');
});

// ===== OPCIONAL: CERRAR MENÚ AL HACER CLICK FUERA =====
document.addEventListener('click', (e) => {
    if(!menuToggle.contains(e.target) && !navList.contains(e.target)) {
        navList.classList.remove('show');
        menuToggle.classList.remove('open');
    }
});
