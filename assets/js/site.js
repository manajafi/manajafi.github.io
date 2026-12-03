(function () {
    function ensureMainLandmark() {
        var mainEl = document.querySelector("main.main");
        if (mainEl && !mainEl.id) {
            mainEl.id = "main-content";
            mainEl.setAttribute("tabindex", "-1");
        }
    }

    function initThemeToggle() {
        var toggleBtn = document.querySelector("[data-theme-toggle]");
        if (!toggleBtn) {
            return;
        }

        toggleBtn.addEventListener("click", function () {
            var current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
            var next = current === "dark" ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", next);
            try {
                localStorage.setItem("man-theme", next);
            } catch (e) {}
        });
    }

    function initDrawerEnhancements() {
        var backdrop = document.querySelector("[data-nav-backdrop]");
        var toggleBtn = document.querySelector(".mobile-nav-toggle");

        function closeDrawer() {
            if (document.body.classList.contains("mobile-nav-active")) {
                document.body.classList.remove("mobile-nav-active");
                if (toggleBtn) {
                    toggleBtn.classList.add("bi-list");
                    toggleBtn.classList.remove("bi-x");
                }
            }
        }

        if (backdrop) {
            backdrop.addEventListener("click", closeDrawer);
        }

        if (toggleBtn) {
            toggleBtn.addEventListener("keydown", function (e) {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleBtn.click();
                }
            });
        }

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") {
                closeDrawer();
            }
        });
    }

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

    function initCourseBadges() {
        var tags = document.querySelectorAll(".features-2 .feature-tags span");
        tags.forEach(function (tag) {
            var txt = (tag.textContent || "").trim();
            if (txt.indexOf("در حال برگزاری") !== -1 || txt.indexOf("در حال ثبت") !== -1) {
                tag.classList.add("tag-live");
            }
        });
    }

    function initSkillsFilter() {
        var skillsSection = document.querySelector("section#skills .skills-grid");
        if (!skillsSection || skillsSection.dataset.toolbarReady === "true") {
            return;
        }
        skillsSection.dataset.toolbarReady = "true";

        var toolbar = document.createElement("div");
        toolbar.className = "skills-toolbar";
        toolbar.innerHTML =
            '<div class="skills-search-box">' +
            '  <i class="bi bi-search" aria-hidden="true"></i>' +
            '  <input type="search" class="skills-search-input" placeholder="جستجوی مهارت (مثلاً C#، Blazor، SQL Server...)" aria-label="جستجوی مهارت‌های فنی">' +
            "</div>" +
            '<div class="skills-level-filters" role="group" aria-label="فیلتر سطح مهارت">' +
            '  <button type="button" class="skills-filter-btn active" data-level="all">همه سطوح</button>' +
            '  <button type="button" class="skills-filter-btn" data-level="level-expert">متخصص</button>' +
            '  <button type="button" class="skills-filter-btn" data-level="level-advanced">پیشرفته</button>' +
            '  <button type="button" class="skills-filter-btn" data-level="level-intermediate">متوسط</button>' +
            "</div>";

        skillsSection.insertBefore(toolbar, skillsSection.firstChild);

        var searchInput = toolbar.querySelector(".skills-search-input");
        var filterBtns = toolbar.querySelectorAll(".skills-filter-btn");
        var activeLevel = "all";

        function applySkillsFilter() {
            var q = (searchInput.value || "").trim().toLowerCase();
            var cols = skillsSection.querySelectorAll(":scope > .row > [class*='col-']");
            cols.forEach(function (col) {
                var cardTitle = (col.querySelector(".skill-header h3")?.textContent || "").toLowerCase();
                var items = col.querySelectorAll(".skill-item");
                var visibleCount = 0;

                items.forEach(function (item) {
                    var name = (item.querySelector(".skill-name")?.textContent || "").toLowerCase();
                    var badge = item.querySelector(".skill-level-badge");
                    var matchesQuery = !q || name.indexOf(q) !== -1 || cardTitle.indexOf(q) !== -1;
                    var matchesLevel = activeLevel === "all" || (badge && badge.classList.contains(activeLevel));

                    if (matchesQuery && matchesLevel) {
                        item.style.display = "";
                        visibleCount++;
                    } else {
                        item.style.display = "none";
                    }
                });

                col.style.display = visibleCount > 0 ? "" : "none";
            });
        }

        searchInput.addEventListener("input", applySkillsFilter);
        filterBtns.forEach(function (btn) {
            btn.addEventListener("click", function () {
                filterBtns.forEach(function (b) {
                    b.classList.remove("active");
                });
                btn.classList.add("active");
                activeLevel = btn.getAttribute("data-level") || "all";
                applySkillsFilter();
            });
        });
    }

    function initSite() {
        ensureMainLandmark();
        initThemeToggle();
        initDrawerEnhancements();
        initGalleryLayouts();
        initGalleryModal();
        initCourseBadges();
        initSkillsFilter();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initSite);
    } else {
        initSite();
    }
})();
