// Menú móvil
document.getElementById("mobile-menu").addEventListener("click", () => {
    document.querySelector(".nav-menu").classList.toggle("active");
});

// Formulario WhatsApp
document.getElementById("formWhatsApp").addEventListener("submit", function(e){
    e.preventDefault();
    let nombre = nombre.value;
    let tel = telefono.value;
    let planSel = plan.value;

    let mensaje = `Hola! Soy ${nombre}. Me interesa el plan ${planSel}. Mi número es ${tel}.`;
    window.open(`https://wa.me/18295551234?text=${encodeURIComponent(mensaje)}`, "_blank");
});

// Animación scroll reveal
function reveal() {
    document.querySelectorAll(".reveal").forEach(el => {
        let top = el.getBoundingClientRect().top;
        if(top < window.innerHeight - 80){ el.classList.add("active"); }
    });
}
window.addEventListener("scroll", reveal);
reveal();

// Animación Scroll Reveal
function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 120; // Ajusta qué tan pronto aparece

        if (elementTop < windowHeight - revealPoint) {
            element.classList.add("active");
        } else {
            element.classList.remove("active"); 
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// Resaltar menú según la sección en pantalla
// Resaltar menú según la sección en pantalla
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-menu ul li a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(sec => {
        const sectionTop = sec.offsetTop - 200; // <- Ajuste importante
        if (scrollY >= sectionTop) {
            current = sec.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active-section");
        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active-section");
        }
    });
});

