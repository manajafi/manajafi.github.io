(function () {
  try {
    var savedTheme = localStorage.getItem("man-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  } catch (e) {}
})();

class SiteHeader extends HTMLElement {
  connectedCallback() {
    const rawPage = window.location.pathname.split("/").pop();
    const currentPage = !rawPage || rawPage === "" ? "index.html" : rawPage;

    const navItems = [
      { href: "index.html", label: "خانه", icon: "bi-house-door" },
      { href: "about.html", label: "درباره من", icon: "bi-person" },
      { href: "skills.html", label: "مهارت‌ها", icon: "bi-cpu" },
      { href: "resume.html", label: "سوابق کاری", icon: "bi-briefcase" },
      { href: "projects.html", label: "پروژه‌ها", icon: "bi-layers" },
      { href: "services.html", label: "خدمات", icon: "bi-grid-1x2" },
      { href: "portfolio.html", label: "ویدیوها", icon: "bi-play-btn" },
      { href: "gallery.html", label: "گالری", icon: "bi-images" },
      { href: "courses.html", label: "دوره‌ها", icon: "bi-mortarboard" },
      { href: "webinar.html", label: "رویدادها", icon: "bi-broadcast" },
    ];

    const navLinksHtml = navItems
      .map((item) => {
        const isActive = currentPage === item.href;
        const activeClass = isActive ? ' class="active" aria-current="page"' : "";
        return `<li><a href="${item.href}"${activeClass}><i class="bi ${item.icon}" aria-hidden="true"></i><span>${item.label}</span></a></li>`;
      })
      .join("\n                ");

    this.outerHTML = `
<a href="#main-content" class="skip-to-content">پرش به محتوای اصلی</a>
<div class="nav-backdrop" data-nav-backdrop aria-hidden="true"></div>
<header id="header" class="header pro-header fixed-top">
    <div class="container-xxl pro-header-inner">
        <a href="index.html" class="pro-brand" aria-label="صفحه اصلی محمد امین نجفی">
            <span class="pro-brand-avatar">
                <img src="assets/images/man-1.jpg" alt="" width="38" height="38" decoding="async">
            </span>
            <span class="pro-brand-text">
                <strong>محمد امین نجفی</strong>
                <small>AI &amp; .NET Architect</small>
            </span>
        </a>

        <nav id="navmenu" class="navmenu pro-navmenu" aria-label="منوی اصلی وب‌سایت">
            <div class="pro-drawer-head d-xl-none">
                <div class="pro-drawer-profile">
                    <img src="assets/images/man-1.jpg" alt="محمد امین نجفی" width="48" height="48" decoding="async">
                    <div>
                        <strong>محمد امین نجفی</strong>
                        <span>مهندس نرم‌افزار و هوش مصنوعی</span>
                    </div>
                </div>
            </div>
            <ul>
                ${navLinksHtml}
            </ul>
            <div class="pro-drawer-foot d-xl-none">
                <a href="https://wa.me/+989366605048/" class="btn-pro-cta w-100 justify-content-center" target="_blank" rel="noopener">
                    <i class="bi bi-whatsapp" aria-hidden="true"></i>
                    <span>گفتگو و مشاوره مستقیم</span>
                </a>
            </div>
        </nav>

        <div class="pro-header-actions">
            <button type="button" class="pro-theme-toggle" data-theme-toggle aria-label="تغییر حالت نمایش روشن و تیره" title="تغییر تم روشن / تیره">
                <i class="bi bi-moon-stars theme-icon-dark" aria-hidden="true"></i>
                <i class="bi bi-sun theme-icon-light" aria-hidden="true"></i>
            </button>
            <a href="https://wa.me/+989366605048/" class="btn-pro-cta d-none d-sm-inline-flex" target="_blank" rel="noopener">
                <i class="bi bi-chat-dots" aria-hidden="true"></i>
                <span>ارتباط مستقیم</span>
            </a>
            <i class="mobile-nav-toggle d-xl-none bi bi-list" role="button" tabindex="0" aria-label="باز و بسته کردن منوی سایت"></i>
        </div>
    </div>
</header>`;
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.outerHTML = `
<footer id="footer" class="footer pro-footer">
    <div class="container">
        <div class="pro-footer-grid">
            <div class="pro-footer-brand">
                <div class="d-flex align-items-center gap-3 mb-3">
                    <img src="assets/images/man-1.jpg" alt="محمد امین نجفی" class="pro-footer-avatar" width="52" height="52" loading="lazy" decoding="async">
                    <div>
                        <h3 class="pro-footer-title">محمد امین نجفی</h3>
                        <p class="pro-footer-role">مهندس نرم‌افزار، معمار .NET و توسعه‌دهنده راهکارهای AI Agent</p>
                    </div>
                </div>
                <p class="pro-footer-desc">
                    طراحی و توسعه سامانه‌های مقیاس‌پذیر سازمانی، عامل‌های هوشمند هوش مصنوعی و برگزاری کارگاه‌ها و دوره‌های تخصصی پروژه‌محور.
                </p>
            </div>

            <div class="pro-footer-links">
                <h4>دسترسی سریع</h4>
                <ul>
                    <li><a href="about.html">درباره من</a></li>
                    <li><a href="projects.html">پروژه‌های شاخص</a></li>
                    <li><a href="resume.html">سوابق کاری و تدریس</a></li>
                    <li><a href="skills.html">مهارت‌های تخصصی</a></li>
                </ul>
            </div>

            <div class="pro-footer-links">
                <h4>آموزش و رویداد</h4>
                <ul>
                    <li><a href="courses.html">دوره‌های آموزشی</a></li>
                    <li><a href="gallery.html">گالری تصاویر کارگاه‌ها</a></li>
                    <li><a href="portfolio.html">ویدیوهای آموزشی</a></li>
                    <li><a href="webinar.html">وبینارها و ارائه‌ها</a></li>
                </ul>
            </div>

            <div class="pro-footer-contact">
                <h4>ارتباط و شبکه‌های اجتماعی</h4>
                <p>برای مشاوره فنی، همکاری در پروژه‌های هوش مصنوعی یا برگزاری دوره‌های سازمانی در ارتباط باشید.</p>
                <div class="social-links pro-social-links">
                    <a href="https://wa.me/+989366605048/" aria-label="واتساپ" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i></a>
                    <a href="https://github.com/manajafi" aria-label="گیت‌هاب" target="_blank" rel="noopener"><i class="bi bi-github" aria-hidden="true"></i></a>
                    <a href="https://t.me/manajafidev" aria-label="تلگرام" target="_blank" rel="noopener"><i class="bi bi-telegram" aria-hidden="true"></i></a>
                    <a href="https://www.instagram.com/mohammadaminnajafi74?igsh=MWFndGhsNHpvY3h0bw==" aria-label="اینستاگرام" target="_blank" rel="noopener"><i class="bi bi-instagram" aria-hidden="true"></i></a>
                    <a href="https://www.linkedin.com/in/mohammad-amin-najafi" aria-label="لینکدین" target="_blank" rel="noopener"><i class="bi bi-linkedin" aria-hidden="true"></i></a>
                </div>
            </div>
        </div>

        <div class="pro-footer-bottom">
            <p>© <span>۱۴۰۳ - ۱۴۰۵</span> محمد امین نجفی — کلیه حقوق این وب‌سایت محفوظ است.</p>
            <a href="services.html" class="pro-footer-service-link">مشاهده خدمات تخصصی <i class="bi bi-arrow-left-short" aria-hidden="true"></i></a>
        </div>
    </div>
</footer>

<a href="#" id="scroll-top" class="scroll-top d-flex align-items-center justify-content-center" aria-label="بازگشت به بالای صفحه">
    <i class="bi bi-arrow-up-short" aria-hidden="true"></i>
</a>`;
  }
}

customElements.define("site-header", SiteHeader);
customElements.define("site-footer", SiteFooter);
