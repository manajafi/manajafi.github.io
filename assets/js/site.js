(function () {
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

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initGalleryModal);
    } else {
        initGalleryModal();
    }
})();
