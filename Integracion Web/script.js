// =========================
// MENSAJE DE BIENVENIDA
// =========================

window.addEventListener("load", () => {

    console.log("Página multimedia cargada correctamente 🚀");

});

// =========================
// EFECTO HOVER EN CARDS
// =========================

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "scale(1.03)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "scale(1)";

    });

});

// =========================
// PLAY AUTOMÁTICO VISUAL
// =========================

const video = document.querySelector("video");

video.addEventListener("play", () => {

    video.style.boxShadow =
    "0 0 25px rgba(37,99,235,0.7)";

});

video.addEventListener("pause", () => {

    video.style.boxShadow = "none";

});

// =========================
// SCROLL SUAVE
// =========================

document.documentElement.style.scrollBehavior = "smooth";