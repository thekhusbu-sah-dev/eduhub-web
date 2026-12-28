 // show first frame as preview (no play)
        let mainVid = document.getElementById("mainVideo");
        mainVid.addEventListener("loadedmetadata", () => {
            mainVid.currentTime = 0.2;
            mainVid.pause();
        });

        // open popup + play
        mainVid.addEventListener("click", () => {
            document.getElementById("videoPopup").style.display = "flex";
            document.getElementById("popupVideo").play();
        });

        // close popup + pause
        document.getElementById("closePopup").addEventListener("click", () => {
            document.getElementById("videoPopup").style.display = "none";
            document.getElementById("popupVideo").pause();
        });








        // <!-- **************************** section 2 *************************** -->
        // DISABLE ALL SCRIPT ON MOBILE
        if (window.innerWidth <= 768) {

            console.log("Mobile detected – mini menu disabled.");

        } else {

            /* ============================================
                1) MENU CLICK + SMOOTH SCROLL
            ============================================ */
            const menuItems = document.querySelectorAll(".course-mini-menu li");
            const sections = document.querySelectorAll(".course-content");

            menuItems.forEach(item => {
                item.addEventListener("click", () => {

                    // Active on click
                    menuItems.forEach(li => li.classList.remove("active"));
                    item.classList.add("active");

                    // Smooth Scroll
                    const targetSection = document.getElementById(item.dataset.target);
                    const topPos = targetSection.offsetTop - 120;

                    window.scrollTo({
                        top: topPos,
                        behavior: "smooth"
                    });
                });
            });


            /* ============================================
                2) SCROLL SPY (Auto Active on Scroll)
            ============================================ */
            window.addEventListener("scroll", () => {
                let scrollPos = window.scrollY + 180; // adjust for top gap

                sections.forEach(section => {
                    if (
                        scrollPos >= section.offsetTop &&
                        scrollPos < section.offsetTop + section.offsetHeight
                    ) {
                        let id = section.getAttribute("id");

                        // Remove active from all
                        menuItems.forEach(li => li.classList.remove("active"));

                        // Set active to matching menu
                        document
                            .querySelector(`.course-mini-menu li[data-target="${id}"]`)
                            .classList.add("active");
                    }
                });
            });


            /* ============================================
                3) HEADER HIDE + MINI MENU STICKY
            ============================================ */
            const mainHeader = document.querySelector("header");
            const miniHeader = document.getElementById("courseMiniHeader");

            let miniMenuTimeout;

            window.addEventListener("scroll", () => {

                if (window.scrollY > 200) {

                    // hide main header
                    mainHeader.style.transform = "translateY(-100%)";

                    clearTimeout(miniMenuTimeout);

                    miniMenuTimeout = setTimeout(() => {
                        miniHeader.classList.add("sticky");
                    }, 200);

                } else {
                    mainHeader.style.transform = "translateY(0)";
                    miniHeader.classList.remove("sticky");
                    clearTimeout(miniMenuTimeout);
                }
            });

        }




        // course filter end******************

        // course Flush Accordion
        function toggleAccordion(btn) {
            const item = btn.parentElement.parentElement;
            const allItems = document.querySelectorAll('.accordion-item');

            allItems.forEach(i => {
                if (i !== item) i.classList.remove('activee');
            });

            item.classList.toggle('activee');
        }
        // course Flush Accordion ed


