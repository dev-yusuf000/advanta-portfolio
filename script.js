// ADVANTA WEBSITE INTERACTIONS

document.addEventListener("DOMContentLoaded", () => {

    // Reveal elements as visitors scroll down
    const elements = document.querySelectorAll(
        ".intro-section, .section-heading, .featured-video, .portfolio-card, .service-card, .process-card, .contact-section"
    );

    elements.forEach(element => {
        element.style.opacity = "0";
        element.style.transform = "translateY(25px)";
        element.style.transition = "opacity 0.7s ease, transform 0.7s ease";
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    elements.forEach(element => observer.observe(element));


    // Highlight navigation links while scrolling
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".navbar nav a");

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${entry.target.id}`
                    );
                });
            }
        });
    }, {
        threshold: 0.35
    });

    sections.forEach(section => sectionObserver.observe(section));

});