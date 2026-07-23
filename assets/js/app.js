/*=====================================================
BETHEL TALENT SOLUTIONS
Production JavaScript
Version 4.0
=====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==========================================
    STICKY HEADER
    ==========================================*/

    const header = document.querySelector(".header");

    if (header) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 60) {

                header.classList.add("scrolled");

            } else {

                header.classList.remove("scrolled");

            }

        });

    }


    /*==========================================
    MOBILE MENU
    Supports both .mobile-menu and .menu-toggle
    ==========================================*/

    const menuButton =
        document.querySelector(".mobile-menu") ||
        document.querySelector(".menu-toggle");

    const navMenu = document.querySelector(".nav-menu");

    if (menuButton && navMenu) {

        menuButton.addEventListener("click", () => {

            menuButton.classList.toggle("active");

            navMenu.classList.toggle("active");

        });


        document.querySelectorAll(".nav-menu a").forEach(link => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("active");

                menuButton.classList.remove("active");

            });

        });

    }


    /*==========================================
    SMOOTH SCROLL
    ==========================================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const targetID = this.getAttribute("href");

            if (
                !targetID ||
                targetID === "#" ||
                targetID === "#consultationModal"
            ) {

                return;

            }

            const target = document.querySelector(targetID);

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth",
                block: "start"

            });

        });

    });


    /*==========================================
    CONSULTATION MODAL
    ==========================================*/

    const modal = document.getElementById("consultationModal");

    const openButtons =
        document.querySelectorAll(".open-modal");

    const closeButton =
        document.querySelector(".close-modal");


    function closeModal() {

        if (!modal) return;

        modal.classList.remove("active");

        document.body.style.overflow = "";

    }


    if (modal) {

        openButtons.forEach(button => {

            button.addEventListener("click", event => {

                event.preventDefault();

                modal.classList.add("active");

                document.body.style.overflow = "hidden";

            });

        });


        if (closeButton) {

            closeButton.addEventListener(
                "click",
                closeModal
            );

        }


        modal.addEventListener("click", event => {

            if (event.target === modal) {

                closeModal();

            }

        });


        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                closeModal();

            }

        });

    }


    /*==========================================
    FAQ ACCORDION
    ==========================================*/

    const faqItems =
        document.querySelectorAll(".faq-item");


    faqItems.forEach(item => {

        const question =
            item.querySelector(".faq-question");


        if (!question) return;


        question.addEventListener("click", () => {

            faqItems.forEach(faq => {

                if (faq !== item) {

                    faq.classList.remove("active");

                }

            });


            item.classList.toggle("active");

        });

    });


    /*==========================================
    ANIMATED COUNTERS
    ==========================================*/

    const counters =
        document.querySelectorAll(".counter");


    if ("IntersectionObserver" in window) {

        const counterObserver =
            new IntersectionObserver(entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;


                    const counter =
                        entry.target;


                    const target =
                        Number(counter.dataset.target);


                    let current = 0;


                    const increment =
                        Math.max(
                            1,
                            Math.ceil(target / 100)
                        );


                    function updateCounter() {

                        current += increment;


                        if (current >= target) {

                            counter.textContent =
                                target;

                            return;

                        }


                        counter.textContent =
                            current;


                        requestAnimationFrame(
                            updateCounter
                        );

                    }


                    updateCounter();


                    counterObserver.unobserve(
                        counter
                    );

                });

            }, {

                threshold: 0.5

            });


        counters.forEach(counter => {

            counterObserver.observe(counter);

        });

    }


    /*==========================================
    SCROLL REVEAL
    ==========================================*/

    const revealItems =
        document.querySelectorAll(

            ".service-card, " +
            ".industry-card, " +
            ".why-card, " +
            ".process-card, " +
            ".testimonial-card, " +
            ".pricing-card, " +
            ".contact-card, " +
            ".stat-box"

        );


    if ("IntersectionObserver" in window) {

        const revealObserver =
            new IntersectionObserver(entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;


                    entry.target.classList.add(
                        "fade-up"
                    );


                    revealObserver.unobserve(
                        entry.target
                    );

                });

            }, {

                threshold: 0.15

            });


        revealItems.forEach(item => {

            revealObserver.observe(item);

        });

    }


    /*==========================================
    ACTIVE NAVIGATION
    ==========================================*/

    const sections =
        document.querySelectorAll("section");


    const navLinks =
        document.querySelectorAll(
            ".nav-menu a"
        );


    if (sections.length && navLinks.length) {

        window.addEventListener("scroll", () => {

            let current = "";


            sections.forEach(section => {

                const sectionTop =
                    section.offsetTop - 150;


                if (
                    window.scrollY >= sectionTop
                ) {

                    current =
                        section.getAttribute(
                            "id"
                        );

                }

            });


            navLinks.forEach(link => {

                link.classList.remove(
                    "active"
                );


                if (
                    link.getAttribute("href") ===
                    "#" + current
                ) {

                    link.classList.add(
                        "active"
                    );

                }

            });

        });

    }


    /*==========================================
    BACK TO TOP
    Supports both IDs
    ==========================================*/

    const topButton =
        document.getElementById("backToTop") ||
        document.getElementById("scrollTop");


    if (topButton) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 500) {

                topButton.classList.add("show");

            } else {

                topButton.classList.remove("show");

            }

        });


        topButton.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }


    /*==========================================
    CONTACT FORM
    ==========================================*/

    const contactForm =
        document.querySelector(
            ".contact-form form"
        ) ||
        document.getElementById(
            "contactForm"
        );


    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            event => {

                event.preventDefault();


                alert(
                    "Thank you for contacting Bethel Talent Solutions. We will reach out to you shortly."
                );


                contactForm.reset();

            }

        );

    }


    /*==========================================
    MODAL FORM
    ==========================================*/

    const modalForm =
        document.querySelector(
            "#consultationModal form"
        );


    if (modalForm) {

        modalForm.addEventListener(
            "submit",
            event => {

                event.preventDefault();


                alert(
                    "Thank you! We will contact you within 24 hours."
                );


                modalForm.reset();


                closeModal();

            }

        );

    }


    console.log(
        "Bethel Talent Solutions website loaded successfully."
    );

});

/*==========================================
BACK TO TOP
==========================================*/

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            backToTop.classList.add("visible");

        } else {

            backToTop.classList.remove("visible");

        }

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}