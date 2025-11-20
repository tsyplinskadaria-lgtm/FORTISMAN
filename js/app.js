(() => {
    "use strict";
    document.addEventListener("DOMContentLoaded", (function() {
        const burgerBtn = document.querySelector(".burger-btn");
        const headerInfo = document.querySelector(".header__info");
        const burgerIcon = burgerBtn.querySelector(".burger-icon");
        let isMenuOpen = false;
        burgerBtn.addEventListener("click", (() => {
            isMenuOpen = !isMenuOpen;
            headerInfo.classList.toggle("active");
            burgerIcon.classList.remove("animate-in");
            burgerIcon.classList.add("animate-out");
            setTimeout((() => {
                burgerIcon.src = isMenuOpen ? "./img/svg/close-bth.svg" : "./img/main/menu.png";
                burgerIcon.classList.remove("animate-out");
                burgerIcon.classList.add("animate-in");
            }), 200);
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const header = document.querySelector(".header");
        window.addEventListener("scroll", (() => {
            if (window.scrollY > 50) header.classList.add("scrolled"); else header.classList.remove("scrolled");
        }));
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const links = document.querySelectorAll(".menu__link");
        const currentPage = window.location.pathname.split("/").pop();
        links.forEach((link => {
            link.classList.remove("active");
            const linkPage = link.getAttribute("href");
            if (linkPage === currentPage || currentPage === "" && linkPage === "index.html") link.classList.add("active");
        }));
    }));
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return rect.top <= window.innerHeight && rect.bottom >= 0;
    }
    function handleScroll() {
        const elements = document.querySelectorAll(".animate");
        elements.forEach((element => {
            if (isInViewport(element)) {
                element.classList.add("active");
                element.classList.remove("animate");
            }
        }));
    }
    window.addEventListener("scroll", handleScroll);
    document.addEventListener("DOMContentLoaded", handleScroll);
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".pilars-tabs__content");
    tabButtons.forEach((button => {
        button.addEventListener("click", (() => {
            const target = button.dataset.tab;
            tabButtons.forEach((btn => btn.classList.remove("active")));
            button.classList.add("active");
            tabContents.forEach((content => {
                if (content.id === target) content.classList.add("active"); else content.classList.remove("active");
            }));
        }));
    }));
    document.querySelectorAll(".programs-accordeon__header").forEach((header => {
        header.addEventListener("click", (() => {
            const item = header.closest(".programs-accordeon__item");
            const content = item.querySelector(".programs-accordeon__content");
            const arrow = header.querySelector(".arrow-accordeon");
            const toggle = item.querySelector(".toggle");
            const isActive = item.classList.contains("active");
            document.querySelectorAll(".programs-accordeon__item").forEach((i => {
                i.classList.remove("active");
                const c = i.querySelector(".programs-accordeon__content");
                c.style.maxHeight = null;
                const a = i.querySelector(".arrow-accordeon");
                a?.classList.remove("active");
                const t = i.querySelector(".toggle");
                if (t) t.textContent = "More";
            }));
            if (!isActive) {
                item.classList.add("active");
                const contentInner = content.querySelector(".programs-accordeon__content-inner");
                content.style.maxHeight = contentInner.scrollHeight + "px";
                arrow?.classList.add("active");
                toggle.textContent = "Less";
            }
        }));
    }));
    document.querySelectorAll(".fortisman-system__step").forEach((step => {
        const content = step.querySelector(".fortisman-system__content");
        const circle = step.querySelector(".fortisman-system__circle");
        const observer = new IntersectionObserver((entries => {
            entries.forEach((entry => {
                if (entry.isIntersecting) {
                    content.classList.add("active");
                    step.classList.add("active");
                    circle.classList.add("active");
                }
            }));
        }), {
            threshold: .8
        });
        observer.observe(step);
    }));
    window["FLS"] = true;
})();