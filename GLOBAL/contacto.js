const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita envío inmediato

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    let errors = [];

    if(name.length < 2) errors.push("Nombre demasiado corto");
    if(!/^[\w.-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(email)) errors.push("Email inválido");
    if(message.length < 5) errors.push("Mensaje demasiado corto");

    if(errors.length > 0) {
        formStatus.textContent = errors.join(', ');
        formStatus.style.color = '#c0392b';
    } else {
        formStatus.textContent = "Enviando...";
        formStatus.style.color = getComputedStyle(document.documentElement).getPropertyValue('--accent');

        // Aquí se puede enviar a PHP con fetch
        form.submit();
    }
});
