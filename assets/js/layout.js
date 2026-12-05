class SiteHeader extends HTMLElement {
  connectedCallback() {
    const currentPage =
      window.location.pathname.split("/").pop() || "index.html";

    const navItems = [
      {
        href: "index.html",
        label: "خانه",
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3 13h1v7c0 1.103.897 2 2 2h12c1.103 0 2-.897 2-2v-7h1a1 1 0 0 0 .707-1.707l-9-9a.999.999 0 0 0-1.414 0l-9 9A1 1 0 0 0 3 13zm7 7v-5h4v5h-4zm2-15.586 6 6V15l.001 5H16v-5c0-1.103-.897-2-2-2h-4c-1.103 0-2 .897-2 2v5H6v-9.586l6-6z"/></svg>',
      },
      {
        href: "resume.html",
        label: "سوابق و مهارت‌ها",
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20 6h-3V4c0-1.103-.897-2-2-2H9c-1.103 0-2 .897-2 2v2H4c-1.103 0-2 .897-2 2v11c0 1.103.897 2 2 2h16c1.103 0 2-.897 2-2V8c0-1.103-.897-2-2-2zm-5-2v2H9V4h6zM8 8h12v3H4V8h4zM4 19v-6h6v2h4v-2h6l.001 6H4z"/></svg>',
      },
      {
        href: "projects.html",
        label: "پروژه‌ها و خدمات",
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20 5h-8.586L9.707 3.293A.997.997 0 0 0 9 3H4c-1.103 0-2 .897-2 2v14c0 1.103.897 2 2 2h16c1.103 0 2-.897 2-2V7c0-1.103-.897-2-2-2zM4 19V7h16l.002 12H4z"/></svg>',
      },
      {
        href: "courses.html",
        label: "آموزش و رویدادها",
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M2 8v11.529S6.621 19.357 12 22c5.379-2.643 10-2.471 10-2.471V8s-5.454 0-10 2.471C7.454 8 2 8 2 8z"/><circle cx="12" cy="5" r="3"/></svg>',
      },
      {
        href: "gallery.html",
        label: "گالری تصاویر",
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H8c-1.103 0-2 .897-2 2v12c0 1.103.897 2 2 2h12c1.103 0 2-.897 2-2V4c0-1.103-.897-2-2-2zM8 16V4h12l.002 12H8z"/><path d="M4 8H2v12c0 1.103.897 2 2 2h12v-2H4V8z"/><path d="m12 12-1-1-2 3h10l-4-6z"/></svg>',
      },
    ];

    const navLinksHtml = navItems
      .map((item) => {
        const activeClass = currentPage === item.href ? ' class="active"' : "";
        return `<li><a href="${item.href}"${activeClass}>${item.icon}<span>${item.label}</span></a></li>`;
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
        <div class="copyright text-center">
            <p>© <span>۱۴۰۳ - ۱۴۰۵</span> | <span>کلیه حق و حقوق این وب سایت محفوظ می‌باشد.</span></p>
        </div>

        <div class="social-links d-flex justify-content-center">
            <a href="https://wa.me/+989366605048/"><i class="bi bi-whatsapp"></i></a>
            <a href="https://github.com/manajafi"><i class="bi bi-github"></i></a>
            <a href="https://t.me/manajafidev"><i class="bi bi-telegram"></i></a>
            <a href="https://www.instagram.com/mohammadaminnajafi74?igsh=MWFndGhsNHpvY3h0bw=="><i class="bi bi-instagram"></i></a>
            <a href="https://www.linkedin.com/in/mohammad-amin-najafi"><i class="bi bi-linkedin"></i></a>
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
