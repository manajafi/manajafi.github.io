class SiteHeader extends HTMLElement {
  connectedCallback() {
    const currentPage =
      window.location.pathname.split("/").pop() || "index.html";

    const navItems = [
      { href: "index.html", label: "خانه" },
      { href: "resume.html", label: "سوابق و مهارت‌ها" },
      { href: "projects.html", label: "پروژه‌ها و خدمات" },
      { href: "courses.html", label: "آموزش و رویدادها" },
      { href: "gallery.html", label: "گالری تصاویر" },
    ];

    const navLinksHtml = navItems
      .map((item) => {
        const activeClass = currentPage === item.href ? ' class="active"' : "";
        return `<li><a href="${item.href}"${activeClass}><span>${item.label}</span></a></li>`;
      })
      .join("\n                ");

    this.outerHTML = `
<header id="header" class="header fixed-top">
    <div class="container d-flex align-items-center justify-content-between gap-3">
        <a href="index.html" class="header-brand">محمد امین نجفی</a>

        <nav id="navmenu" class="navmenu" aria-label="منوی اصلی">
            <ul>
                ${navLinksHtml}
            </ul>
        </nav>

        <button type="button" class="mobile-nav-toggle bi bi-list" aria-label="باز و بسته کردن منو" aria-expanded="false" aria-controls="navmenu"></button>
    </div>
    <div class="mobile-nav-backdrop" aria-hidden="true"></div>
</header>`;
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.outerHTML = `
<footer id="footer" class="footer dark-background">
    <div class="container">
        <div class="social-links d-flex justify-content-center">
            <a href="https://wa.me/+989366605048/"><i class="bi bi-whatsapp"></i></a>
            <a href="https://github.com/manajafi"><i class="bi bi-github"></i></a>
            <a href="https://t.me/manajafidev"><i class="bi bi-telegram"></i></a>
            <a href="https://www.instagram.com/mohammadaminnajafi74?igsh=MWFndGhsNHpvY3h0bw=="><i class="bi bi-instagram"></i></a>
            <a href="https://www.linkedin.com/in/mohammad-amin-najafi"><i class="bi bi-linkedin"></i></a>
        </div>

        <div class="copyright text-center">
            <p>© <span>۱۴۰۳ - ۱۴۰۵</span> | <span>کلیه حق و حقوق این وب سایت محفوظ می‌باشد.</span></p>
        </div>
    </div>
</footer>

<a href="#" id="scroll-top" class="scroll-top d-flex align-items-center justify-content-center">
    <i class="bi bi-arrow-up-short"></i>
</a>`;
  }
}

customElements.define("site-header", SiteHeader);
customElements.define("site-footer", SiteFooter);
