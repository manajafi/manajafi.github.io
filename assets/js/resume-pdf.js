(function () {
    "use strict";

    function cleanText(el) {
        return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
    }

    function escapeHtml(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function absUrl(path) {
        try {
            return new URL(path, window.location.href).href;
        } catch (e) {
            return path;
        }
    }

    async function fetchDoc(page) {
        var sep = page.indexOf("?") === -1 ? "?" : "&";
        var res = await fetch(page + sep + "_ts=" + Date.now(), { cache: "no-store" });
        if (!res.ok) {
            throw new Error("HTTP " + res.status + " for " + page);
        }
        var html = await res.text();
        return new DOMParser().parseFromString(html, "text/html");
    }

    function collectLiveSiteData(resumeDoc, projectsDoc) {
        // 1. Identity & Bio from current index.html DOM
        var heroTitleEl = document.querySelector("#hero .hero-title");
        var nameText = "محمد امین نجفی";
        if (heroTitleEl) {
            var firstNode = heroTitleEl.childNodes[0];
            if (firstNode && firstNode.nodeType === 3 && firstNode.textContent.trim()) {
                nameText = firstNode.textContent.trim();
            }
        }

        var rolesText = "مهندس نرم‌افزار • متخصص هوش مصنوعی • مدرس و منتور تخصصی";

        var introP = document.querySelector("#about .intro p");
        var aboutParagraphs = "";
        if (introP) {
            var tmp = document.createElement("div");
            var parts = introP.innerHTML.split(/<br\s*\/?>/i).map(function (chunk) {
                tmp.innerHTML = chunk;
                return cleanText(tmp);
            }).filter(Boolean);
            aboutParagraphs = parts.join(" ");
        }

        var avatarEl = document.querySelector("#hero .hero-main-image") || document.querySelector("#about .profile-image img");
        var avatarSrc = avatarEl ? absUrl(avatarEl.getAttribute("src")) : absUrl("assets/images/man-1.jpg");

        var stats = Array.from(document.querySelectorAll("#about .skills-grid .skill-item")).map(function (item) {
            return {
                num: cleanText(item.querySelector("h4")),
                label: cleanText(item.querySelector("p"))
            };
        });

        // 2. Contact links from footer
        var whatsappLink = document.querySelector('a[href*="wa.me"]');
        var phoneDisplay = "0936 660 5048";
        if (whatsappLink) {
            var m = whatsappLink.getAttribute("href").match(/(\d{10,13})/);
            if (m) {
                var raw = m[1].replace(/^98/, "0");
                if (raw.length === 11) {
                    phoneDisplay = raw.slice(0, 4) + " " + raw.slice(4, 7) + " " + raw.slice(7);
                }
            }
        }

        // 3. Work experiences from resume.html
        var works = Array.from(resumeDoc.querySelectorAll(".experience-card")).map(function (card) {
            return {
                role: cleanText(card.querySelector(".role-info h3")),
                org: cleanText(card.querySelector(".role-info h4")),
                duration: cleanText(card.querySelector(".duration")),
                desc: cleanText(card.querySelector(".card-body p"))
            };
        });

        // 4. Teaching items from resume.html
        var teachings = Array.from(resumeDoc.querySelectorAll(".education-item")).map(function (item) {
            return {
                inst: cleanText(item.querySelector(".degree-header h3")),
                role: cleanText(item.querySelector(".degree-header .institution")),
                year: cleanText(item.querySelector(".degree-header .year"))
            };
        });

        // 5. Skills from resume.html
        var skillGroups = Array.from(resumeDoc.querySelectorAll(".skill-card")).map(function (card) {
            var title = cleanText(card.querySelector(".skill-header h3"));
            var items = Array.from(card.querySelectorAll(".skill-item")).slice(0, 6).map(function (si) {
                var badge = cleanText(si.querySelector(".skill-level-badge"));
                return {
                    name: cleanText(si.querySelector(".skill-name")),
                    highlight: badge.indexOf("تخصصی") !== -1 || badge.indexOf("مسلط") !== -1
                };
            });
            return { title: title, items: items };
        });

        // 6. Projects from projects.html
        var projects = Array.from(projectsDoc.querySelectorAll(".advanced-feature-card")).map(function (card) {
            return {
                title: cleanText(card.querySelector("h5")),
                badge: cleanText(card.querySelector(".feature-status-badge")),
                desc: cleanText(card.querySelector(".feature-content p"))
            };
        });

        return {
            name: nameText,
            roles: rolesText,
            bio: aboutParagraphs,
            avatarSrc: avatarSrc,
            stats: stats,
            phone: phoneDisplay,
            works: works,
            teachings: teachings,
            skillGroups: skillGroups,
            projects: projects
        };
    }

    function buildResumeHtml(data) {
        var fontReg = absUrl("assets/font/IRANSansXFaNum-Regular.woff");
        var fontBlk = absUrl("assets/font/IRANSansXFaNum-Black.woff");

        var statsList = data.stats.slice(0, 3);
        statsList.push({ num: "3500+", label: "ساعت تدریس تخصصی" });

        var statsHtml = statsList.map(function (s) {
            return '<div class="stat-card"><div class="stat-num" dir="ltr">' + escapeHtml(s.num) + '</div><div class="stat-label">' + escapeHtml(s.label) + '</div></div>';
        }).join("");

        var worksHtml = data.works.map(function (w) {
            var orgHtml = w.org ? '<div class="exp-org">' + escapeHtml(w.org) + '</div>' : "";
            return '<article class="exp-card">' +
                '<div class="exp-top"><div><div class="exp-role">' + escapeHtml(w.role) + '</div>' + orgHtml + '</div>' +
                '<span class="date-pill">' + escapeHtml(w.duration) + '</span></div>' +
                '<div class="exp-desc">' + escapeHtml(w.desc) + '</div>' +
                '</article>';
        }).join("");

        var teachingsHtml = data.teachings.map(function (t) {
            return '<div class="teach-card">' +
                '<div class="teach-top"><span class="teach-inst">' + escapeHtml(t.inst) + '</span>' +
                '<span class="teach-yr">' + escapeHtml(t.year) + '</span></div>' +
                '<div class="teach-role">' + escapeHtml(t.role) + '</div>' +
                '</div>';
        }).join("");

        var projectsHtml = data.projects.map(function (p) {
            return '<div class="proj-card">' +
                '<div class="proj-top"><span class="proj-title">' + escapeHtml(p.title) + '</span>' +
                '<span class="proj-badge" dir="ltr">' + escapeHtml(p.badge) + '</span></div>' +
                '<div class="proj-desc">' + escapeHtml(p.desc) + '</div>' +
                '</div>';
        }).join("");

        var skillsHtml = data.skillGroups.map(function (g) {
            var tags = g.items.map(function (it) {
                return '<span class="tag' + (it.highlight ? ' hi' : '') + '" dir="ltr">' + escapeHtml(it.name) + '</span>';
            }).join("");
            return '<div class="skill-box"><div class="skill-box-title" dir="ltr">' + escapeHtml(g.title) + '</div><div class="tags">' + tags + '</div></div>';
        }).join("");

        return '<!DOCTYPE html><html lang="fa" dir="rtl"><head><meta charset="UTF-8">' +
            '<title>رزومه ' + escapeHtml(data.name) + '</title>' +
            '<style>' +
            '@font-face{font-family:"IRANSansX";src:url("' + fontReg + '") format("woff");font-weight:400;font-style:normal;}' +
            '@font-face{font-family:"IRANSansX";src:url("' + fontBlk + '") format("woff");font-weight:700;font-style:normal;}' +
            '@page{size:A4;margin:10mm 11mm;}' +
            '*{box-sizing:border-box;margin:0;padding:0;-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important;}' +
            'body{font-family:"IRANSansX",Tahoma,sans-serif;font-size:9pt;line-height:1.5;color:#1e293b;background:#fff;direction:rtl;}' +
            '.banner{background:linear-gradient(135deg,#0b2a3c 0%,#104958 60%,#145e63 100%);color:#fff;border-radius:12px;padding:15px 18px;display:flex;align-items:center;justify-content:space-between;gap:14px;margin-bottom:11px;}' +
            '.banner-right{display:flex;align-items:center;gap:13px;}' +
            '.avatar-wrap{width:72px;height:72px;border-radius:50%;border:2.5px solid #5eead4;overflow:hidden;flex-shrink:0;background:#0b2a3c;}' +
            '.avatar-wrap img{width:100%;height:100%;object-fit:cover;object-position:top center;}' +
            '.identity h1{font-size:15.5pt;font-weight:700;color:#fff;margin-bottom:3px;}' +
            '.identity .roles{font-size:8.4pt;color:#ccfbf1;margin-bottom:3px;}' +
            '.identity .degree{font-size:8pt;color:#99f6e4;opacity:.92;}' +
            '.banner-left{text-align:left;direction:ltr;font-size:8pt;line-height:1.65;flex-shrink:0;}' +
            '.contact-row{display:flex;align-items:center;justify-content:flex-end;gap:6px;}' +
            '.contact-label{color:#e2a94b;font-weight:700;font-size:7.6pt;direction:rtl;}' +
            '.contact-val{color:#fff;text-decoration:none;}' +
            '.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin-bottom:12px;}' +
            '.stat-card{background:#f8fafc;border:1px solid #d5e6e5;border-top:2.5px solid #0f766e;border-radius:8px;padding:7px 9px;text-align:center;}' +
            '.stat-num{font-size:12.5pt;font-weight:700;color:#0f766e;line-height:1.2;}' +
            '.stat-label{font-size:7.6pt;color:#64748b;margin-top:2px;}' +
            '.sec-head{display:flex;align-items:center;gap:8px;margin:11px 0 7px 0;break-after:avoid;page-break-after:avoid;}' +
            '.sec-diamond{width:7px;height:7px;background:#0f766e;transform:rotate(45deg);flex-shrink:0;}' +
            '.sec-title{font-size:10.2pt;font-weight:700;color:#0f2c3f;white-space:nowrap;}' +
            '.sec-line{flex:1;height:1px;background:#cbd5e1;}' +
            '.bio-box{font-size:8.3pt;line-height:2;color:#334155;text-align:justify;margin-bottom:8px;}' +
            '.exp-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:6px 9px;}' +
            '.exp-card{background:#f8fafc;border:1px solid #e2e8f0;border-right:3px solid #0f766e;border-radius:7px;padding:6px 8px;break-inside:avoid;page-break-inside:avoid;}' +
            '.exp-top{display:flex;justify-content:space-between;align-items:flex-start;gap:6px;margin-bottom:2px;}' +
            '.exp-role{font-size:8.3pt;font-weight:700;color:#0f2c3f;}' +
            '.exp-org{font-size:7.6pt;color:#0f766e;font-weight:700;}' +
            '.date-pill{background:#e6f4f1;color:#0f766e;font-size:7pt;font-weight:700;padding:1.5px 6px;border-radius:999px;white-space:nowrap;flex-shrink:0;}' +
            '.exp-desc{font-size:7.4pt;color:#475569;line-height:2;}' +
            '.teach-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:5px 7px;}' +
            '.teach-card{background:#fff;border:1px solid #dbe7e6;border-radius:6px;padding:5px 7px;break-inside:avoid;page-break-inside:avoid;}' +
            '.teach-top{display:flex;justify-content:space-between;align-items:center;gap:4px;margin-bottom:2px;}' +
            '.teach-inst{font-size:7.7pt;font-weight:700;color:#0f2c3f;}' +
            '.teach-role{font-size:7.2pt;color:#0f766e;}' +
            '.teach-yr{font-size:6.8pt;background:#e6f4f1;color:#0f766e;padding:1px 5px;border-radius:999px;white-space:nowrap;}' +
            '.proj-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:6px 9px;}' +
            '.proj-card{background:#f8fafc;border:1px solid #e2e8f0;border-radius:7px;padding:6px 8px;break-inside:avoid;page-break-inside:avoid;}' +
            '.proj-top{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:2px;}' +
            '.proj-title{font-size:8.1pt;font-weight:700;color:#0f2c3f;}' +
            '.proj-badge{font-size:6.7pt;background:#e0f2fe;color:#0369a1;padding:1px 6px;border-radius:999px;white-space:nowrap;font-weight:700;}' +
            '.proj-desc{font-size:7.3pt;color:#475569;line-height:2;}' +
            '.skills-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:6px 7px;}' +
            '.skill-box{background:#f8fafc;border:1px solid #e2e8f0;border-radius:7px;padding:6px 8px;break-inside:avoid;page-break-inside:avoid;}' +
            '.skill-box-title{font-size:7.9pt;font-weight:700;color:#0f2c3f;margin-bottom:4px;text-align:right;}' +
            '.tags{display:flex;flex-wrap:wrap;gap:3px;}' +
            '.tag{font-size:6.8pt;background:#fff;border:1px solid #cbd5e1;color:#1e293b;padding:1px 5px;border-radius:4px;}' +
            '.tag.hi{background:#e6f4f1;border-color:#99f6e4;color:#0f766e;font-weight:700;}' +
            '</style></head><body>' +
            '<header class="banner"><div class="banner-right"><div class="avatar-wrap"><img src="' + escapeHtml(data.avatarSrc) + '" alt="' + escapeHtml(data.name) + '"></div>' +
            '<div class="identity"><h1>' + escapeHtml(data.name) + '</h1><div class="roles">' + escapeHtml(data.roles) + '</div><div class="degree">کارشناسی ارشد مهندسی کامپیوتر — گرایش نرم‌افزار</div></div></div>' +
            '<div class="banner-left">' +
            '<div class="contact-row"><span class="contact-val">' + escapeHtml(data.phone) + '</span><span class="contact-label">موبایل:</span></div>' +
            '<div class="contact-row"><span class="contact-val">manajafi.github.io</span><span class="contact-label">وب‌سایت:</span></div>' +
            '<div class="contact-row"><span class="contact-val">github.com/manajafi</span><span class="contact-label">گیت‌هاب:</span></div>' +
            '<div class="contact-row"><span class="contact-val">linkedin.com/in/mohammad-amin-najafi</span><span class="contact-label">لینکدین:</span></div>' +
            '</div></header>' +
            '<section class="stats-grid">' + statsHtml + '</section>' +
            '<div class="sec-head"><span class="sec-diamond"></span><span class="sec-title">خلاصه حرفه‌ای و شرح حال</span><span class="sec-line"></span></div>' +
            '<p class="bio-box">' + escapeHtml(data.bio) + '</p>' +
            '<div class="sec-head"><span class="sec-diamond"></span><span class="sec-title">سوابق کاری</span><span class="sec-line"></span></div>' +
            '<section class="exp-grid">' + worksHtml + '</section>' +
            '<div class="sec-head"><span class="sec-diamond"></span><span class="sec-title">سوابق تدریس دانشگاهی و تخصصی</span><span class="sec-line"></span></div>' +
            '<section class="teach-grid">' + teachingsHtml + '</section>' +
            '<div class="sec-head"><span class="sec-diamond"></span><span class="sec-title">پروژه‌های شاخص</span><span class="sec-line"></span></div>' +
            '<section class="proj-grid">' + projectsHtml + '</section>' +
            '<div class="sec-head"><span class="sec-diamond"></span><span class="sec-title">مهارت‌های کلیدی</span><span class="sec-line"></span></div>' +
            '<section class="skills-cards">' + skillsHtml + '</section>' +
            '</body></html>';
    }

    function printResumeHtml(htmlString) {
        var existing = document.getElementById("live-resume-print-frame");
        if (existing) {
            existing.remove();
        }
        var iframe = document.createElement("iframe");
        iframe.id = "live-resume-print-frame";
        iframe.style.position = "fixed";
        iframe.style.right = "0";
        iframe.style.bottom = "0";
        iframe.style.width = "0";
        iframe.style.height = "0";
        iframe.style.border = "0";
        iframe.style.visibility = "hidden";
        document.body.appendChild(iframe);

        var doc = iframe.contentDocument || iframe.contentWindow.document;
        doc.open();
        doc.write(htmlString);
        doc.close();

        var triggerPrint = function () {
            iframe.contentWindow.focus();
            iframe.contentWindow.print();
        };

        iframe.onload = function () {
            var fontsReady = doc.fonts && doc.fonts.ready ? doc.fonts.ready : Promise.resolve();
            fontsReady.then(function () {
                setTimeout(triggerPrint, 180);
            });
        };
    }

    function initResumePdfButton() {
        var btn = document.getElementById("download-resume-pdf");
        if (!btn || btn.dataset.pdfReady === "true") {
            return;
        }
        btn.dataset.pdfReady = "true";

        var originalHtml = btn.innerHTML;
        btn.addEventListener("click", async function () {
            if (btn.disabled) {
                return;
            }
            btn.disabled = true;
            btn.innerHTML = '<i class="bi bi-hourglass-split"></i> در حال آماده‌سازی PDF...';

            try {
                var results = await Promise.all([
                    fetchDoc("resume.html"),
                    fetchDoc("projects.html")
                ]);
                var data = collectLiveSiteData(results[0], results[1]);
                var html = buildResumeHtml(data);
                printResumeHtml(html);
            } catch (err) {
                console.error("Resume PDF error:", err);
                alert("برای دریافت نسخه زنده PDF، لطفاً صفحه را از طریق آدرس وب‌سایت یا سرور محلی باز کنید.");
            } finally {
                btn.disabled = false;
                btn.innerHTML = originalHtml;
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initResumePdfButton);
    } else {
        initResumePdfButton();
    }
})();
