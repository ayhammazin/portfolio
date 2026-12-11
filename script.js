
document.addEventListener("DOMContentLoaded", () => {

    // ========================================
    // STYLES COMMUNS ET LISIBILITÉ
    // ========================================

    const style = document.createElement("style");
    style.id = "site-behavior-styles";

    style.textContent = `

        .mobile-menu-button {
            display: none;
        }

        /* LISIBILITÉ SUR LES GRANDS ÉCRANS */

        @media (min-width: 1001px) {

            main > section:not(.hero)
            .section-description {
                color: #e4ecf7;
                font-size: 20px;
                font-weight: 500;
            }

            main > section:not(.hero) :is(
                .parcours-card li,
                .microbus-left p,
                .microbus-projects,
                .metier-panel p,
                .metier-passion p,
                .formation-note,
                .avenir-vision-text,
                .avenir-passion p,
                .avenir-goal p,
                .avenir-conclusion p:not(.avenir-label)
            ) {
                color: #e4ecf7;
                font-size: 18px;
                font-weight: 500;
                line-height: 1.5;
            }

            .metier-step p,
            .plan-step p {
                font-size: 17px;
                font-weight: 500;
            }

            .comp-quality small {
                font-size: 16px;
                font-weight: 500;
            }

            :is(
                .comp-tags span,
                .comp-goals li,
                .microbus-skills span,
                .metier-tools span,
                .formation-skills span,
                .formation-tests li
            ) {
                font-size: 16px;
                font-weight: 600;
            }

            .formation-cess {
                font-size: 15px;
            }
        }


        /* MENU MOBILE */

        @media (max-width: 800px) {

            .site-header {
                position: relative;
                z-index: 100;
                flex-wrap: wrap !important;
                display: flex !important;
                flex-direction: row !important;
                align-items: center !important;
                justify-content: space-between !important;

                gap: 10px;
                padding: 16px !important;
            }

            .site-header .logo {
                width: auto !important;
                min-width: 0;
                font-size: 19px;
            }

            .site-header .home-logo {
                font-size: clamp(18px, 5vw, 22px);
            }

            .mobile-menu-button {
                display: inline-flex !important;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;

                padding: 10px 12px;

                color: #f7bb62;
                background: #10203a;
                border: 1px solid #f7bb62;
                border-radius: 11px;

                font: 600 14px Arial, sans-serif;
                cursor: pointer;
            }

            
.site-header .top-nav {
    display: none !important;
    position: static !important;

    order: 3;
    flex: 0 0 100%;

    width: 100% !important;
    max-height: 45dvh;
    padding: 12px;

    overflow-x: hidden !important;
    overflow-y: auto !important;

    background: #0b1b31;

    border: 1px solid rgba(247,187,98,.4);
    border-radius: 14px;

    box-shadow: 0 15px 40px rgba(0,0,0,.4);
}


            .site-header.menu-open .top-nav {
                display: grid !important;
                grid-template-columns:
                    repeat(2, minmax(0, 1fr));
                gap: 8px;
            }

            .site-header .top-nav a {
                display: flex;
                align-items: center;
                justify-content: center;

                min-height: 46px;
                padding: 12px 8px;

                white-space: normal !important;
                text-align: center;

                background: #142843;
                border: 1px solid rgba(247,187,98,.2);
                border-radius: 10px;
            }

            .site-header .top-nav a.active {
                border-color: #f7bb62;
            }
        }


        /* ANIMATION DES CARTES */

        @media (prefers-reduced-motion: no-preference) {

            .page-reveal {
                animation: pageReveal .5s ease both;
            }

            @keyframes pageReveal {

                from {
                    opacity: .8;
                    transform: translateY(9px);
                }

                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        }
    `;

    document.head.appendChild(style);


    // ========================================
    // MENU MOBILE
    // ========================================

    const header = document.querySelector(".site-header");
    const nav = header?.querySelector(".top-nav");

    if (header && nav) {

        if (!nav.id) {
            nav.id = "main-mobile-nav";
        }

        const button = document.createElement("button");

        button.type = "button";
        button.className = "mobile-menu-button";
        button.textContent = "☰ Menu";

        button.setAttribute("aria-controls", nav.id);
        button.setAttribute("aria-expanded", "false");

        nav.before(button);

        function closeMenu() {

            header.classList.remove("menu-open");

            button.setAttribute(
                "aria-expanded",
                "false"
            );
        }

        button.addEventListener("click", () => {

            const open = header.classList.toggle(
                "menu-open"
            );

            button.setAttribute(
                "aria-expanded",
                String(open)
            );
        });

        document.addEventListener("click", event => {

            if (!header.contains(event.target)) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }
        });

        nav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);
        });
    }


    // ========================================
    // ANIMATIONS DES PAGES INTERNES
    // ========================================

    const section = document.querySelector(
        "main > section:not(.hero)"
    );

    if (!section) return;

    if (
        !("IntersectionObserver" in window) ||
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {
        return;
    }

    const cards = section.querySelectorAll(
        ".parcours-card, .microbus-left, .microbus-right, " +
        ".microbus-result, .metier-panel, .metier-step, " +
        ".metier-passion, .comp-panel, .comp-next, " +
        ".formation-fact, .formation-panel, .formation-session, " +
        ".plan-step, .avenir-vision, .avenir-goal, " +
        ".avenir-conclusion"
    );

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            entry.target.classList.add("page-reveal");

            observer.unobserve(entry.target);
        });

    }, {
        threshold: 0.08
    });

    cards.forEach(card => observer.observe(card));

});
/* ===== INFORMATIONS DES ÉTAPES SUR MOBILE ===== */

document.addEventListener("DOMContentLoaded", () => {

    const scene = document.querySelector(".hero .journey-scene");
    if (!scene) return;

    const mobile = window.matchMedia("(max-width: 800px)");

    const panel = document.createElement("aside");
    panel.className = "mobile-stage-info";
    panel.hidden = true;
    panel.setAttribute("aria-live", "polite");

    scene.appendChild(panel);
    scene.classList.add("mobile-info-ready");

    const stops = [...scene.querySelectorAll(".journey-stop")];

    stops.forEach((stop, index) => {

        stop.addEventListener("toggle", () => {

            if (!mobile.matches) return;

            if (!stop.open) {
                if (panel.dataset.stop === String(index)) {
                    panel.hidden = true;
                }
                return;
            }

            panel.dataset.stop = String(index);
            panel.replaceChildren();

            const head = document.createElement("div");
            head.className = "stage-info-head";

            const title = document.createElement("strong");
            title.textContent =
                stop.querySelector("summary").textContent.trim();

            const close = document.createElement("button");
            close.type = "button";
            close.textContent = "×";
            close.setAttribute("aria-label", "Fermer");

            close.addEventListener("click", () => {
                stop.open = false;
                panel.hidden = true;
            });

            head.append(title, close);

            const content =
                stop.querySelector(":scope > p").cloneNode(true);

            panel.append(head, content);
            panel.hidden = false;

            // Afficher le panneau s'il est hors écran

            const rect = panel.getBoundingClientRect();

            if (
                rect.bottom < 0 ||
                rect.top > window.innerHeight
            ) {
                panel.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }
        });
    });
});

