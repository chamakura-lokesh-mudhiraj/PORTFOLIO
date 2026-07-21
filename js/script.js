const progressBar = document.querySelector(".scroll-progress");
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");
const backToTop = document.querySelector(".back-to-top");
const typedText = document.querySelector("#typedText");
const navLinks = document.querySelectorAll(".main-nav a");
const skillCards = document.querySelectorAll(".skill-card");
const contactForm = document.querySelector(".contact-form");

if (window.AOS) {
    AOS.init({
        duration: 850,
        easing: "ease-out-cubic",
        once: true,
        offset: 80
    });
}

if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';
    });
}

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        if (!mainNav || !navToggle) return;
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});

if (typedText) {
    const phrases = [
        "intelligent products",
        "computer vision tools",
        "generative AI apps",
        "ML-powered workflows"
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let removing = false;

    function typeLoop() {
        const current = phrases[phraseIndex];
        typedText.textContent = current.slice(0, charIndex);

        if (!removing && charIndex < current.length) {
            charIndex += 1;
        } else if (removing && charIndex > 0) {
            charIndex -= 1;
        } else if (!removing) {
            removing = true;
            setTimeout(typeLoop, 1200);
            return;
        } else {
            removing = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
        }

        setTimeout(typeLoop, removing ? 38 : 74);
    }

    typeLoop();
}

function updateScrollUi() {
    const scrollTop = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const progress = height > 0 ? (scrollTop / height) * 100 : 0;

    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }

    if (backToTop) {
        backToTop.classList.toggle("visible", scrollTop > 520);
    }

    document.querySelectorAll("section[id]").forEach((section) => {
        const sectionTop = section.offsetTop - 140;
        const sectionBottom = sectionTop + section.offsetHeight;
        const id = section.getAttribute("id");

        if (scrollTop >= sectionTop && scrollTop < sectionBottom) {
            navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
        }
    });
}

window.addEventListener("scroll", updateScrollUi, { passive: true });
updateScrollUi();

if (backToTop) {
    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const card = entry.target;
        const progress = card.querySelector("progress");
        progress.value = Number(card.dataset.skill || 0);
        skillObserver.unobserve(card);
    });
}, { threshold: 0.35 });

skillCards.forEach((card) => skillObserver.observe(card));

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const button = event.currentTarget.querySelector("button");
        button.innerHTML = '<i class="fa-solid fa-check"></i> Message Ready';
        setTimeout(() => {
            button.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
            event.currentTarget.reset();
        }, 1800);
    });
}
