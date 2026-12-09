
document.addEventListener("DOMContentLoaded", () => {

    // Ne pas modifier la page d'accueil
    const page = document.querySelector("main > section:not(.hero)");

    if (!page) return;


    // ========================================
    // STYLE DES PAGES INTERNES
    // ========================================

    const style = document.createElement("style");

    style.textContent = `

        /* =====================================
           LISIBILITÉ
        ===================================== */

        main > section:not(.hero) {
            --text-secondary: #e4ecf7;
            font-family: system-ui, Arial, sans-serif;
        }

        main > section:not(.hero) .section-description {
            color: #e4ecf7;
            font-weight: 500;
        }

        .top-nav a {
            font-weight: 600;
        }


        /* =====================================
           GRANDS ÉCRANS ET TÉLÉVISION
        ===================================== */

        @media (min-width: 1001px) {

            .top-nav a {
                font-size: 15px;
            }

            .section-description {
                font-size: 20px;
                line-height: 1.5;
            }

            /* MON PARCOURS */

            .parcours-card li {
                font-size: 18px;
                font-weight: 500;
                line-height: 1.55;
            }

            .card-date {
                font-size: 16px;
                font-weight: 600;
            }

            /* MICROBUS */

            .microbus-left p,
            .microbus-projects {
                font-size: 18px;
                font-weight: 500;
                line-height: 1.55;
            }

            .microbus-skills span {
                font-size: 18px;
                font-weight: 600;
            }

            /* MON MÉTIER */

            .metier-panel p,
            .metier-passion p {
                font-size: 18px;
                font-weight: 500;
            }

            .metier-tools span {
                font-size: 17px;
                font-weight: 600;
            }

            .metier-step p {
                font-size: 17px;
                font-weight: 500;
                line-height: 1.5;
            }

            .metier-step h3 {
                font-size: 20px;
            }

            /* COMPÉTENCES */

            .comp-quality strong {
                font-size: 17px;
                font-weight: 700;
            }

            .comp-quality small {
                color: #e4ecf7;
                font-size: 16px;
                font-weight: 500;
                line-height: 1.45;
            }

            .comp-tags span,
            .comp-goals li {
                font-size: 16px;
                font-weight: 600;
                color: #f0f5ff;
            }

            .comp-panel h3 {
                font-size: 19px;
            }

            /* FORMATION */

            .formation-fact span,
            .formation-label {
                font-size: 14px;
            }

            .formation-skills span,
            .formation-tests li {
                font-size: 17px;
                font-weight: 600;
            }

            .formation-note {
                font-size: 18px;
                font-weight: 500;
            }

            .formation-cess {
                font-size: 15px;
                font-weight: 500;
                line-height: 1.5;
            }

            /* PLAN D'ACTION */

            .plan-step p,
            .plan-alternative > p {
                font-size: 17px;
                font-weight: 500;
                line-height: 1.55;
            }

            .plan-step h2 {
                font-size: 20px;
            }

            /* MON AVENIR */

            .avenir-vision-text {
                font-size: 19px;
                font-weight: 500;
            }

            .avenir-passion p,
            .avenir-goal p,
            .avenir-conclusion p:not(.avenir-label) {
                font-size: 18px;
                font-weight: 500;
                line-height: 1.5;
            }

            /* NAVIGATION */

            .page-navigation a,
            .page-navigation span {
                font-size: 16px;
                font-weight: 600;
            }

        }


        /* =====================================
           DATE FORMATION JAVA
        ===================================== */

        .formation-session {
            color: #e4ecf7;
            font-size: 18px;
            font-weight: 500;
        }

        .formation-session strong {
            color: #f7bb62;
        }

        .formation-session small {
            color: #e0e8f4;
            font-size: 15px;
        }


        /* =====================================
           LIGNE DORÉE SOUS LES TITRES
        ===================================== */

        main > section:not(.hero) .section-heading {
            position: relative;
        }

        main > section:not(.hero) .section-heading::after {
            content: "";
            position: absolute;
            left: 50%;
            bottom: -9px;

            width: 65px;
            height: 2px;

            transform: translateX(-50%);

            background: linear-gradient(
                90deg,
                transparent,
                #f7bb62,
                transparent
            );

            box-shadow:
                0 0 12px rgba(247, 187, 98, 0.35);

            border-radius: 20px;
        }


        /* =====================================
           APPARITION DES CARTES
        ===================================== */

        .tv-item {
            opacity: 0;
            translate: 0 14px;

            transition:
                opacity 0.5s ease,
                translate 0.5s ease;

            transition-delay: var(--tv-delay, 0ms);
        }

        .tv-item.tv-visible {
            opacity: 1;
            translate: 0 0;
        }


        /* =====================================
           EFFETS DORÉS
        ===================================== */

        :is(
            .parcours-card,
            .microbus-left,
            .microbus-right,
            .metier-panel,
            .metier-step,
            .comp-panel,
            .comp-quality,
            .formation-fact,
            .formation-panel,
            .plan-step,
            .avenir-vision,
            .avenir-goal
        ) {
            transition:
                transform 0.3s ease,
                border-color 0.3s ease,
                box-shadow 0.3s ease;
        }

        :is(
            .parcours-card,
            .microbus-left,
            .microbus-right,
            .metier-panel,
            .metier-step,
            .comp-panel,
            .comp-quality,
            .formation-fact,
            .formation-panel,
            .plan-step,
            .avenir-vision,
            .avenir-goal
        ):hover {
            border-color: rgba(247,187,98,0.8);

            box-shadow:
                0 12px 30px rgba(0,0,0,0.25),
                0 0 22px rgba(247,187,98,0.12);
        }


        /* =====================================
           LIGNE DU PLAN D'ACTION
        ===================================== */

        .plan-steps::before {
            transform-origin: left center;
            animation: planLine 1.2s ease-out both;
        }

        @keyframes planLine {
            from {
                transform: scaleX(0);
            }

            to {
                transform: scaleX(1);
            }
        }

        .plan-step p + p {
            margin-top: 12px;
        }


        /* =====================================
           LUMIÈRES DISCRÈTES
        ===================================== */

        .microbus-result h3,
        .avenir-passion span {
            text-shadow:
                0 0 16px rgba(247,187,98,0.20);
        }

        .metier-step > span,
        .avenir-number {
            text-shadow:
                0 0 10px rgba(247,187,98,0.25);
        }


        /* =====================================
           ACCESSIBILITÉ
        ===================================== */

        @media (prefers-reduced-motion: reduce) {

            .tv-item,
            .tv-item.tv-visible {
                opacity: 1;
                translate: none;
                transition: none;
            }

            .plan-steps::before {
                animation: none;
            }
        }

    `;

    document.head.appendChild(style);


    // ========================================
    // ANIMATIONS DES CARTES
    // ========================================

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;


    const selectors = [
        ".section-heading",
        ".parcours-card",
        ".microbus-left",
        ".microbus-right",
        ".microbus-skills span",
        ".microbus-result",
        ".metier-panel",
        ".metier-tools span",
        ".metier-step",
        ".metier-passion",
        ".comp-panel",
        ".comp-quality",
        ".comp-next",
        ".formation-fact",
        ".formation-panel",
        ".formation-skills span",
        ".formation-tests li",
        ".formation-session",
        ".plan-step",
        ".avenir-vision",
        ".avenir-goal",
        ".avenir-conclusion"
    ];


    const elements = [];

    selectors.forEach(selector => {

        page.querySelectorAll(selector).forEach(element => {

            if (elements.includes(element)) return;

            elements.push(element);

        });

    });


    elements.forEach((element, index) => {

        element.classList.add("tv-item");

        element.style.setProperty(
            "--tv-delay",
            Math.min(index * 45, 300) + "ms"
        );

    });


    // Afficher rapidement tous les éléments

    requestAnimationFrame(() => {

        requestAnimationFrame(() => {

            elements.forEach(element => {
                element.classList.add("tv-visible");
            });

        });

    });

});
