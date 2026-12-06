import "@fortawesome/fontawesome-free/css/all.min.css";
import Splide from "@splidejs/splide";
import { initFormMessages } from "./form-messages.js";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap";

AOS.init({ once: true });

const gallery = document.querySelector(".gallery__splide");

if (gallery) {
  new Splide(gallery, {
    perPage: 1,
    gap: "1rem",
    arrows: false,
    mediaQuery: "min",
    breakpoints: {
      768: { destroy: "completely" },
    },
    i18n: {
      prev: "Diapositiva anterior",
      next: "Diapositiva següent",
      first: "Ves a la primera diapositiva",
      last: "Ves a l'última diapositiva",
      slideX: "Ves a la diapositiva %s",
      pageX: "Ves a la pàgina %s",
      play: "Reprodueix",
      pause: "Pausa",
      carousel: "carrusel",
      slide: "diapositiva",
      select: "Tria una diapositiva per mostrar-la",
      slideLabel: "%s de %s",
    },
  }).mount();
}

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  initFormMessages(contactForm);
}
