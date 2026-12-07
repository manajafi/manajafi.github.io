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

    function initSkillsCounters() {
        var grid = document.querySelector(".skills-grid");
        if (!grid || grid.dataset.countersReady === "true") {
            return;
        }

        var headings = grid.querySelectorAll(".skill-item h4");
        if (!headings.length) {
            return;
        }

        grid.dataset.countersReady = "true";

        var items = [];
        headings.forEach(function (el) {
            var raw = (el.textContent || "").trim();
            var match = raw.match(/^(\d+)(.*)$/);
            if (!match) {
                return;
            }
            var target = parseInt(match[1], 10);
            var suffix = match[2] || "";
            items.push({ el: el, target: target, suffix: suffix });
            el.textContent = "0" + suffix;
        });

        if (!items.length) {
            return;
        }

        var hasAnimated = false;
        function startCounters() {
            if (hasAnimated) {
                return;
            }
            hasAnimated = true;

            var duration = 2800;
            var startTime = null;

            function step(timestamp) {
                if (!startTime) {
                    startTime = timestamp;
                }
                var progress = Math.min((timestamp - startTime) / duration, 1);
                var eased = 1 - Math.pow(1 - progress, 3);

                items.forEach(function (item) {
                    var value = Math.round(eased * item.target);
                    item.el.textContent = String(value) + item.suffix;
                });

                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            }

            window.requestAnimationFrame(step);
        }

        if ("IntersectionObserver" in window) {
            var observer = new IntersectionObserver(
                function (entries) {
                    entries.forEach(function (entry) {
                        if (entry.isIntersecting) {
                            startCounters();
                            observer.disconnect();
                        }
                    });
                },
                { threshold: 0.35 }
            );
            observer.observe(grid);
        } else {
            startCounters();
        }
    }

    function initPartnersMarquee() {
        var rows = document.querySelectorAll(".partners-marquee-row");
        if (!rows.length) {
            return;
        }

        rows.forEach(function (row) {
            if (row.dataset.marqueeReady === "true") {
                return;
            }
            var group = row.querySelector(".partners-marquee-group");
            if (!group) {
                return;
            }
            row.dataset.marqueeReady = "true";

            var clone = group.cloneNode(true);
            clone.setAttribute("aria-hidden", "true");
            row.appendChild(clone);
        });
    }

    function initCoursesFilter() {
        var layouts = document.querySelectorAll(".courses-filter-layout");
        layouts.forEach(function (layout) {
            if (layout.dataset.filterReady === "true") {
                return;
            }

            var filters = layout.querySelectorAll(".portfolio-filters li[data-filter]");
            var items = layout.querySelectorAll(".courses-grid > *");
            if (!filters.length || !items.length) {
                return;
            }

            layout.dataset.filterReady = "true";

            filters.forEach(function (btn) {
                btn.addEventListener("click", function () {
                    var active = layout.querySelector(".portfolio-filters .filter-active");
                    if (active) {
                        active.classList.remove("filter-active");
                    }
                    btn.classList.add("filter-active");

                    var selector = btn.getAttribute("data-filter") || "*";
                    var cls = selector.charAt(0) === "." ? selector.slice(1) : "";

                    items.forEach(function (item) {
                        var show = selector === "*" || (cls && item.classList.contains(cls));
                        item.classList.toggle("is-hidden", !show);
                    });
                });
            });
        });
    }

    function initSkillsFilter() {
        var section = document.getElementById("skills");
        if (!section || section.dataset.skillsFilterReady === "true") {
            return;
        }

        var filters = section.querySelectorAll(".portfolio-filters li[data-filter]");
        var cards = section.querySelectorAll(".skills-grid [data-skill-category]");
        if (!filters.length || !cards.length) {
            return;
        }

        section.dataset.skillsFilterReady = "true";

        filters.forEach(function (btn) {
            btn.addEventListener("click", function () {
                var active = section.querySelector(".portfolio-filters .filter-active");
                if (active) {
                    active.classList.remove("filter-active");
                }
                btn.classList.add("filter-active");

                var target = btn.getAttribute("data-filter") || "*";

                cards.forEach(function (card) {
                    var category = card.getAttribute("data-skill-category");
                    var show = target === "*" || category === target;
                    card.classList.toggle("is-hidden", !show);

                    if (show) {
                        card.classList.add("aos-animate");
                        card.classList.remove("skill-card-entering");
                        void card.offsetWidth;
                        card.classList.add("skill-card-entering");
                    }
                });
            });
        });
    }

    function initSite() {
        initGalleryLayouts();
        initGalleryModal();
        initMobileNav();
        initSkillsCounters();
        initPartnersMarquee();
        initCoursesFilter();
        initSkillsFilter();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initSite);
    } else {
        initSite();
    }
})();
