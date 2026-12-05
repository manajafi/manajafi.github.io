(function () {
    function initGalleryLayouts() {
        var groups = document.querySelectorAll(".event-gallery .event-photos");
        groups.forEach(function (group) {
            var count = group.querySelectorAll(":scope > .event-photo").length;
            if (count > 0) {
                group.setAttribute("data-photo-count", String(count));
            }
        });
    }

    function initGalleryModal() {
        var modalEl = document.getElementById("galleryImageModal");
        if (!modalEl || modalEl.dataset.galleryReady === "true") {
            return;
        }

        modalEl.dataset.galleryReady = "true";

        var modalImg = modalEl.querySelector(".gallery-modal-image");
        var modalTitle = modalEl.querySelector(".modal-title");

        modalEl.addEventListener("show.bs.modal", function (event) {
            var trigger = event.relatedTarget;
            if (!trigger || !modalImg) {
                return;
            }

            var src = trigger.getAttribute("data-gallery-src");
            var title = trigger.getAttribute("data-gallery-title") || "";

            modalImg.src = src || "";
            modalImg.alt = title;
            if (modalTitle) {
                modalTitle.textContent = title;
            }
        });

        modalEl.addEventListener("hidden.bs.modal", function () {
            if (modalImg) {
                modalImg.src = "";
            }
        });
    }

    function syncMobileNavUi() {
        var isOpen = document.body.classList.contains("mobile-nav-active");
        var toggleBtn = document.querySelector(".mobile-nav-toggle");

        if (!toggleBtn) {
            return;
        }

        toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        toggleBtn.setAttribute(
            "aria-label",
            isOpen ? "بستن منو" : "باز و بسته کردن منو"
        );
    }

    function closeMobileNav() {
        if (!document.body.classList.contains("mobile-nav-active")) {
            return;
        }

        var toggleBtn = document.querySelector(".mobile-nav-toggle");
        if (toggleBtn) {
            toggleBtn.click();
        }
    }

    function initMobileNav() {
        if (document.body.dataset.mobileNavReady === "true") {
            return;
        }

        document.body.dataset.mobileNavReady = "true";

        document.addEventListener("click", function (event) {
            if (event.target.closest(".mobile-nav-toggle")) {
                window.setTimeout(syncMobileNavUi, 0);
                return;
            }

            if (event.target.closest(".mobile-nav-backdrop")) {
                closeMobileNav();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeMobileNav();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth >= 992) {
                closeMobileNav();
            }
        });

        syncMobileNavUi();
    }

    function initSite() {
        initGalleryLayouts();
        initGalleryModal();
        initMobileNav();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initSite);
    } else {
        initSite();
    }
})();
