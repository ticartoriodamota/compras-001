/* =========================================================
   ORÇAMENTO DE MATERIAIS
   CARTÓRIO DA MOTA
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {


        /* =====================================================
           DATA ATUAL
        ====================================================== */

        const dateElement =
            document.getElementById(
                "currentDate"
            );


        if (dateElement) {

            const date =
                new Date();


            dateElement.textContent =
                date.toLocaleDateString(
                    "pt-BR"
                );

        }



        /* =====================================================
           IMPRESSÃO
        ====================================================== */

        const printPage =
            () => {

                window.print();

            };


        const printButton =
            document.getElementById(
                "printPage"
            );


        const printBottom =
            document.getElementById(
                "printBottom"
            );


        const footerPrint =
            document.getElementById(
                "footerPrint"
            );


        if (printButton) {

            printButton.addEventListener(
                "click",
                printPage
            );

        }


        if (printBottom) {

            printBottom.addEventListener(
                "click",
                printPage
            );

        }


        if (footerPrint) {

            footerPrint.addEventListener(
                "click",
                (event) => {

                    event.preventDefault();

                    printPage();

                }
            );

        }



        /* =====================================================
           MENU MOBILE
        ====================================================== */

        const menu =
            document.getElementById(
                "mobileMenu"
            );


        const overlay =
            document.getElementById(
                "mobileOverlay"
            );


        const toggle =
            document.getElementById(
                "menuToggle"
            );


        const close =
            document.getElementById(
                "mobileMenuClose"
            );



        const closeMenu =
            () => {

                if (menu) {

                    menu.classList.remove(
                        "active"
                    );

                    menu.setAttribute(
                        "aria-hidden",
                        "true"
                    );

                }


                if (overlay) {

                    overlay.classList.remove(
                        "active"
                    );

                }

            };



        /* =====================================================
           ABRIR MENU
        ====================================================== */

        if (toggle) {

            toggle.addEventListener(
                "click",
                () => {

                    if (!menu) {

                        return;

                    }


                    menu.classList.add(
                        "active"
                    );


                    menu.setAttribute(
                        "aria-hidden",
                        "false"
                    );


                    if (overlay) {

                        overlay.classList.add(
                            "active"
                        );

                    }

                }
            );

        }



        /* =====================================================
           FECHAR MENU
        ====================================================== */

        if (close) {

            close.addEventListener(
                "click",
                closeMenu
            );

        }


        if (overlay) {

            overlay.addEventListener(
                "click",
                closeMenu
            );

        }



        /* =====================================================
           FECHAR MENU AO CLICAR NOS LINKS
        ====================================================== */

        const mobileLinks =
            document.querySelectorAll(
                ".mobile-menu-links a"
            );


        mobileLinks.forEach(
            (link) => {

                link.addEventListener(
                    "click",
                    closeMenu
                );

            }
        );


        console.log(
            "Orçamento do Cartório da Mota carregado."
        );

    }
);