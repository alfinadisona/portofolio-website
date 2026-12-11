const PROJECTS_API = "http://localhost:3000/api/projects";
const STORAGE_LANG_KEY = "portfolio-lang";
const STORAGE_THEME_KEY = "portfolio-theme";

const TRANSLATIONS = {
    id: {
        page_title: "Alfin Adisona | IT Support & ERP System Support",
        skip_link: "Lewati ke konten utama",
        nav_aria: "Navigasi utama",
        lang_group_aria: "Pilihan bahasa",
        nav_about: "Tentang",
        nav_skills: "Keahlian",
        nav_experience: "Pengalaman",
        nav_projects: "Proyek",
        nav_certifications: "Sertifikasi",
        nav_contact: "Kontak",
        theme_to_dark: "Beralih ke mode gelap",
        theme_to_light: "Beralih ke mode terang",
        menu_open: "Buka menu navigasi",
        menu_close: "Tutup menu navigasi",
        hero_kicker: "Tangerang Selatan, Banten",
        hero_role: "IT Support & ERP System Support untuk Operasional Manufaktur",
        hero_description:
            "Menangani dukungan teknis harian untuk 30+ pengguna aktif, kestabilan jaringan LAN/WAN, administrasi Windows Server, serta integrasi sistem ERP, MES, dan WMS agar operasional produksi berjalan lancar.",
        cta_projects: "Lihat Proyek",
        cta_cv: "Unduh CV (PDF)",
        meta_focus_label: "Fokus Kerja",
        meta_focus_value: "ERP, MES, WMS, Jaringan & Infrastruktur",
        meta_current_label: "Peran Saat Ini",
        portrait_alt: "Foto profil Alfin Adisona",
        portrait_caption: "IT Support & ERP System Support, PT Yuju Indonesia",
        about_heading: "Tentang Saya",
        about_p1:
            "Saya lulusan Teknik Komputer dan Jaringan yang bekerja langsung di lingkungan manufaktur. Tugas utama saya mencakup troubleshooting PC/laptop Windows, pemeliharaan jaringan internal, administrasi aplikasi ERP custom, dan koordinasi teknis bersama vendor.",
        about_p2:
            "Selain menjaga kestabilan operasional harian dan memvalidasi data 72 mesin injection berbasis IoT, saya aktif mendalami Linux, PostgreSQL, Docker, cloud (AWS dan Cloudflare), serta otomasi alur kerja menggunakan Python dan n8n untuk mendukung digitalisasi proses bisnis.",
        fact_location_label: "Domisili",
        fact_edu_label: "Pendidikan",
        fact_edu_value: "SMKN 1 Tangerang, Teknik Komputer dan Jaringan (2020 - 2023)",
        fact_scope_label: "Cakupan Dukungan",
        fact_scope_value: "30+ pengguna aktif, jaringan LAN/WAN, Windows Server, ERP/MES/WMS",
        fact_lang_label: "Bahasa",
        fact_lang_value: "Indonesia (Aktif), Inggris (Dasar, dokumentasi teknis)",
        skills_heading: "Keahlian Teknis",
        skill_support_title: "IT Support & Helpdesk",
        skill_support_desc:
            "Penanganan perangkat harian, dukungan jarak jauh, dan penyelesaian keluhan pengguna lintas divisi.",
        skill_erp_title: "ERP & Sistem Bisnis",
        skill_erp_desc:
            "Administrasi sistem internal manufaktur, validasi data produksi, pelatihan pengguna, dan dokumentasi SOP.",
        skill_network_title: "Jaringan & Monitoring",
        skill_infra_title: "Infrastruktur",
        skill_db_title: "Basis Data",
        skill_auto_title: "Otomasi, Cloud & Web",
        exp_heading: "Pengalaman Kerja",
        exp1_period: "Agustus 2023 - Saat ini",
        exp1_sector: "Manufaktur",
        exp1_b1:
            "Memberikan dukungan teknis harian untuk 30+ pengguna aktif (PC/laptop Windows, jaringan LAN/WAN, dan sistem ERP) dengan 10 hingga 15 permintaan per bulan yang mayoritas terselesaikan kurang dari 24 jam.",
        exp1_b2:
            "Melakukan konfigurasi dan troubleshooting router MikroTik, switch D-Link, access point TP-Link, serta operasional Windows Server untuk file sharing dan pengelolaan akses internal.",
        exp1_b3:
            "Menjaga konektivitas jaringan bagi operasional ERP, MES, dan WMS serta berkoordinasi dengan vendor ERP untuk pembaruan dan penyelesaian isu teknis.",
        exp1_b4:
            "Memantau dan memvalidasi data 72 mesin injection berbasis IoT agar catatan produksi di sistem sesuai dengan kondisi lapangan.",
        exp1_b5:
            "Melatih pengguna terkait pemakaian ERP, menyusun dokumentasi SOP operasional, serta mengembangkan dan mengelola website company profile perusahaan.",
        exp2_period: "April 2022 - Juni 2022",
        exp2_sector: "Telekomunikasi (Magang)",
        exp2_b1:
            "Memvalidasi lebih dari 100 data pelanggan pada sistem berdasarkan hasil kunjungan lapangan agar sesuai dengan kondisi aktual.",
        exp2_b2:
            "Memperbarui dan memverifikasi kelengkapan data pelanggan secara berkala hingga sekitar 500 data per minggu di sistem internal.",
        exp2_b3:
            "Menyusun 100+ laporan validasi, dokumentasi perubahan, dan rekap mingguan menggunakan Microsoft Excel dan Google Docs.",
        projects_heading: "Proyek",
        projects_intro:
            "Catatan proyek teknis yang dikelola melalui database PostgreSQL beserta masalah, solusi, dan hasilnya.",
        projects_filter_aria: "Filter kategori proyek",
        projects_filter_all: "Semua",
        projects_loading: "Memuat daftar proyek dari server...",
        projects_empty_title: "Belum ada proyek yang dipublikasikan.",
        projects_empty_desc: "Data proyek yang ditambahkan melalui panel admin akan muncul secara otomatis di bagian ini.",
        projects_error_title: "Daftar proyek belum dapat dimuat.",
        projects_error_desc:
            "Pastikan layanan backend (http://localhost:3000) dan database PostgreSQL sedang aktif, lalu muat ulang.",
        projects_retry: "Muat Ulang Proyek",
        project_problem: "Masalah",
        project_solution: "Solusi",
        project_technologies: "Teknologi",
        project_result: "Hasil",
        project_uncategorized: "Umum",
        cert_heading: "Sertifikasi & Pelatihan",
        cert_bnsp_title:
            "Sertifikasi Kompetensi Teknik Komputer dan Jaringan (Badan Nasional Sertifikasi Profesi)",
        cert_coursera_title: "Pelatihan & kursus teknis daring",
        cert_aws_title: "Pembelajaran & pelatihan komputasi awan",
        cert_recorded: "Tercatat",
        contact_heading: "Kontak",
        contact_lead:
            "Terbuka untuk diskusi seputar peran IT Support, administrasi ERP/MES/WMS, infrastruktur jaringan, maupun proyek digitalisasi proses internal.",
        contact_email_cta: "Kirim Email",
        contact_copy_cta: "Salin Alamat Email",
        contact_copied: "Alamat email disalin: alfinadisona@gmail.com",
        contact_copy_failed: "Tidak dapat menyalin otomatis. Silakan salin: alfinadisona@gmail.com",
        contact_cv_label: "Curriculum Vitae",
        contact_cv_link: "Buka CV_ALFIN.pdf",
        footer_copy: "© 2026 Alfin Adisona. Dibangun untuk dokumentasi pengalaman dan proyek IT.",
        footer_top: "Kembali ke atas"
    },
    en: {
        page_title: "Alfin Adisona | IT Support & ERP System Support",
        skip_link: "Skip to main content",
        nav_aria: "Primary navigation",
        lang_group_aria: "Language selection",
        nav_about: "About",
        nav_skills: "Skills",
        nav_experience: "Experience",
        nav_projects: "Projects",
        nav_certifications: "Certifications",
        nav_contact: "Contact",
        theme_to_dark: "Switch to dark mode",
        theme_to_light: "Switch to light mode",
        menu_open: "Open navigation menu",
        menu_close: "Close navigation menu",
        hero_kicker: "South Tangerang, Banten",
        hero_role: "IT Support & ERP System Support for Manufacturing Operations",
        hero_description:
            "Supporting 30+ daily active users across Windows workstations, LAN/WAN networking, Windows Server administration, and ERP, MES, and WMS business systems.",
        cta_projects: "View Projects",
        cta_cv: "Download CV (PDF)",
        meta_focus_label: "Core Focus",
        meta_focus_value: "ERP, MES, WMS, Networking & Infrastructure",
        meta_current_label: "Current Role",
        portrait_alt: "Portrait of Alfin Adisona",
        portrait_caption: "IT Support & ERP System Support, PT Yuju Indonesia",
        about_heading: "About Me",
        about_p1:
            "I hold a Computer and Network Engineering background and work directly inside a manufacturing environment. My daily responsibilities cover Windows PC and laptop troubleshooting, internal network maintenance, custom ERP administration, and vendor coordination.",
        about_p2:
            "Alongside keeping operations stable and validating data from 72 IoT-based injection machines, I continue building practical skills in Linux, PostgreSQL, Docker, cloud services (AWS and Cloudflare), and workflow automation with Python and n8n.",
        fact_location_label: "Location",
        fact_edu_label: "Education",
        fact_edu_value: "SMKN 1 Tangerang, Computer and Network Engineering (2020 - 2023)",
        fact_scope_label: "Support Scope",
        fact_scope_value: "30+ active users, LAN/WAN networking, Windows Server, ERP/MES/WMS",
        fact_lang_label: "Languages",
        fact_lang_value: "Indonesian (Fluent), English (Basic, technical documentation)",
        skills_heading: "Technical Skills",
        skill_support_title: "IT Support & Helpdesk",
        skill_support_desc:
            "Daily workstation troubleshooting, remote assistance, and cross-department user support.",
        skill_erp_title: "ERP & Business Systems",
        skill_erp_desc:
            "Internal manufacturing system administration, production data validation, user training, and SOP documentation.",
        skill_network_title: "Networking & Monitoring",
        skill_infra_title: "Infrastructure",
        skill_db_title: "Database",
        skill_auto_title: "Automation, Cloud & Web",
        exp_heading: "Work Experience",
        exp1_period: "August 2023 - Present",
        exp1_sector: "Manufacturing",
        exp1_b1:
            "Deliver daily technical support for 30+ active users (Windows PCs/laptops, LAN/WAN, and ERP), resolving 10 to 15 support requests per month with most completed within 24 hours.",
        exp1_b2:
            "Configure and troubleshoot MikroTik routers, D-Link switches, TP-Link access points, and Windows Server operations for internal file sharing and user access control.",
        exp1_b3:
            "Maintain LAN and internet reliability for ERP, MES, and WMS systems while coordinating with the ERP vendor on updates and issue resolution.",
        exp1_b4:
            "Monitor and validate 72 IoT-based injection machines to ensure system production records match actual shop-floor output.",
        exp1_b5:
            "Train staff on ERP usage, maintain operational SOP documentation, and build and maintain the company profile website.",
        exp2_period: "April 2022 - June 2022",
        exp2_sector: "Telecommunications (Internship)",
        exp2_b1:
            "Validated more than 100 customer records in internal systems against field visit findings for data accuracy.",
        exp2_b2:
            "Updated and verified customer data completeness regularly, covering roughly 500 records per week.",
        exp2_b3:
            "Prepared 100+ validation reports, change logs, and weekly summaries using Microsoft Excel and Google Docs.",
        projects_heading: "Projects",
        projects_intro:
            "Technical case records served from PostgreSQL outlining each problem, solution, stack, and outcome.",
        projects_filter_aria: "Filter projects by category",
        projects_filter_all: "All",
        projects_loading: "Loading projects from server...",
        projects_empty_title: "No projects published yet.",
        projects_empty_desc: "Projects added through the admin panel will appear here automatically.",
        projects_error_title: "Unable to load projects.",
        projects_error_desc:
            "Verify that the backend service (http://localhost:3000) and PostgreSQL database are running, then reload.",
        projects_retry: "Reload Projects",
        project_problem: "Problem",
        project_solution: "Solution",
        project_technologies: "Technologies",
        project_result: "Result",
        project_uncategorized: "General",
        cert_heading: "Certifications & Training",
        cert_bnsp_title:
            "Computer and Network Engineering Competency Certificate (National Professional Certification Agency / BNSP)",
        cert_coursera_title: "Online technical courses & training",
        cert_aws_title: "Cloud computing coursework & training",
        cert_recorded: "Recorded",
        contact_heading: "Contact",
        contact_lead:
            "Available to discuss IT Support roles, ERP/MES/WMS administration, network infrastructure, or internal process digitalization work.",
        contact_email_cta: "Send Email",
        contact_copy_cta: "Copy Email Address",
        contact_copied: "Email copied: alfinadisona@gmail.com",
        contact_copy_failed: "Clipboard unavailable. Copy manually: alfinadisona@gmail.com",
        contact_cv_label: "Curriculum Vitae",
        contact_cv_link: "Open CV_ALFIN.pdf",
        footer_copy: "© 2026 Alfin Adisona. Built to document IT operations experience and projects.",
        footer_top: "Back to top"
    }
};

let currentLang = "id";
let projectsState = {
    status: "loading",
    items: [],
    activeCategory: "ALL"
};

function getSavedValue(key) {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

function saveValue(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch {
        // Storage can be blocked in strict browser modes.
    }
}

function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.id;
    return dict[key] || TRANSLATIONS.id[key] || "";
}

function updateThemeButtonLabel() {
    const themeToggle = document.getElementById("theme-toggle");
    if (!themeToggle) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", isDark ? t("theme_to_light") : t("theme_to_dark"));
}

function updateMenuToggleLabel() {
    const menuToggle = document.getElementById("menu-toggle");
    if (!menuToggle) return;
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-label", isExpanded ? t("menu_close") : t("menu_open"));
}

function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "id";
    document.documentElement.lang = currentLang;
    document.title = t("page_title");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        const value = t(key);
        if (value) {
            el.textContent = value;
        }
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
        const key = el.getAttribute("data-i18n-aria-label");
        const value = t(key);
        if (value) {
            el.setAttribute("aria-label", value);
        }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
        const key = el.getAttribute("data-i18n-alt");
        const value = t(key);
        if (value) {
            el.setAttribute("alt", value);
        }
    });

    const langIdBtn = document.getElementById("lang-id");
    const langEnBtn = document.getElementById("lang-en");
    if (langIdBtn && langEnBtn) {
        langIdBtn.setAttribute("aria-pressed", String(currentLang === "id"));
        langEnBtn.setAttribute("aria-pressed", String(currentLang === "en"));
    }

    updateThemeButtonLabel();
    updateMenuToggleLabel();
    renderProjects();
    saveValue(STORAGE_LANG_KEY, currentLang);
}

function setupLanguageControls() {
    const langIdBtn = document.getElementById("lang-id");
    const langEnBtn = document.getElementById("lang-en");

    if (langIdBtn) {
        langIdBtn.addEventListener("click", () => applyLanguage("id"));
    }
    if (langEnBtn) {
        langEnBtn.addEventListener("click", () => applyLanguage("en"));
    }

    const savedLang = getSavedValue(STORAGE_LANG_KEY);
    applyLanguage(savedLang === "en" ? "en" : "id");
}

function setupThemeToggle() {
    const themeToggle = document.getElementById("theme-toggle");
    if (!themeToggle) return;

    themeToggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        saveValue(STORAGE_THEME_KEY, next);
        updateThemeButtonLabel();
    });

    updateThemeButtonLabel();
}

function setupMobileMenu() {
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    if (!menuToggle || !navLinks) return;

    function setMenuOpen(isOpen) {
        navLinks.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        updateMenuToggleLabel();
    }

    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.contains("active");
        setMenuOpen(!isOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navLinks.classList.contains("active")) {
            setMenuOpen(false);
            menuToggle.focus();
        }
    });

    document.addEventListener("click", (event) => {
        if (
            navLinks.classList.contains("active") &&
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            setMenuOpen(false);
        }
    });
}

function setupCopyEmail() {
    const copyBtn = document.getElementById("copy-email");
    const feedback = document.getElementById("copy-feedback");
    if (!copyBtn || !feedback) return;

    let clearTimer = null;

    copyBtn.addEventListener("click", async () => {
        const email = copyBtn.getAttribute("data-email") || "alfinadisona@gmail.com";
        if (clearTimer) {
            window.clearTimeout(clearTimer);
        }

        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(email);
                feedback.textContent = t("contact_copied");
            } else {
                const tempInput = document.createElement("textarea");
                tempInput.value = email;
                tempInput.setAttribute("readonly", "");
                tempInput.style.position = "absolute";
                tempInput.style.left = "-9999px";
                document.body.appendChild(tempInput);
                tempInput.select();
                const copied = document.execCommand("copy");
                document.body.removeChild(tempInput);
                feedback.textContent = copied ? t("contact_copied") : t("contact_copy_failed");
            }
        } catch {
            feedback.textContent = t("contact_copy_failed");
        }

        clearTimer = window.setTimeout(() => {
            feedback.textContent = "";
        }, 4500);
    });
}

function createField(label, value) {
    const wrapper = document.createElement("div");
    wrapper.className = "project-field";

    const dt = document.createElement("dt");
    dt.textContent = label;

    const dd = document.createElement("dd");
    dd.textContent = value;

    wrapper.appendChild(dt);
    wrapper.appendChild(dd);
    return wrapper;
}

function renderProjectFilters() {
    const filtersEl = document.getElementById("projects-filters");
    if (!filtersEl) return;

    filtersEl.textContent = "";

    if (projectsState.status !== "ready" || projectsState.items.length === 0) {
        filtersEl.hidden = true;
        return;
    }

    const categories = Array.from(
        new Set(
            projectsState.items
                .map((item) => (item.category || "").trim())
                .filter(Boolean)
        )
    );

    if (categories.length < 2) {
        filtersEl.hidden = true;
        return;
    }

    filtersEl.hidden = false;

    const options = [{ value: "ALL", label: t("projects_filter_all") }].concat(
        categories.map((cat) => ({ value: cat, label: cat }))
    );

    options.forEach((opt) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "filter-btn";
        button.textContent = opt.label;
        button.setAttribute("aria-pressed", String(projectsState.activeCategory === opt.value));
        button.addEventListener("click", () => {
            projectsState.activeCategory = opt.value;
            renderProjects();
        });
        filtersEl.appendChild(button);
    });
}

function renderProjects() {
    const container = document.getElementById("projects-container");
    if (!container) return;

    renderProjectFilters();
    container.textContent = "";
    container.setAttribute("aria-busy", String(projectsState.status === "loading"));

    if (projectsState.status === "loading") {
        const box = document.createElement("div");
        box.className = "state-box state-loading";
        box.setAttribute("role", "status");

        const p = document.createElement("p");
        p.textContent = t("projects_loading");
        box.appendChild(p);
        container.appendChild(box);
        return;
    }

    if (projectsState.status === "error") {
        const box = document.createElement("div");
        box.className = "state-box state-error";
        box.setAttribute("role", "alert");

        const title = document.createElement("p");
        title.className = "state-title";
        title.textContent = t("projects_error_title");

        const desc = document.createElement("p");
        desc.textContent = t("projects_error_desc");

        const retryBtn = document.createElement("button");
        retryBtn.type = "button";
        retryBtn.className = "btn btn-secondary";
        retryBtn.textContent = t("projects_retry");
        retryBtn.addEventListener("click", loadProjects);

        box.appendChild(title);
        box.appendChild(desc);
        box.appendChild(retryBtn);
        container.appendChild(box);
        return;
    }

    const visibleItems =
        projectsState.activeCategory === "ALL"
            ? projectsState.items
            : projectsState.items.filter(
                  (item) => (item.category || "").trim() === projectsState.activeCategory
              );

    if (visibleItems.length === 0) {
        const box = document.createElement("div");
        box.className = "state-box state-empty";

        const title = document.createElement("p");
        title.className = "state-title";
        title.textContent = t("projects_empty_title");

        const desc = document.createElement("p");
        desc.textContent = t("projects_empty_desc");

        box.appendChild(title);
        box.appendChild(desc);
        container.appendChild(box);
        return;
    }

    visibleItems.forEach((project) => {
        const card = document.createElement("article");
        card.className = "project-card";

        const header = document.createElement("div");
        header.className = "project-card-head";

        const title = document.createElement("h3");
        title.textContent = project.title || "Untitled Project";
        header.appendChild(title);

        const categoryText = (project.category || "").trim() || t("project_uncategorized");
        const category = document.createElement("span");
        category.className = "project-category";
        category.textContent = categoryText;
        header.appendChild(category);

        card.appendChild(header);

        const details = document.createElement("dl");
        details.className = "project-details";

        const fields = [
            { label: t("project_problem"), value: project.problem },
            { label: t("project_solution"), value: project.solution },
            { label: t("project_technologies"), value: project.technologies || project.technology },
            { label: t("project_result"), value: project.result }
        ];

        fields.forEach((field) => {
            const text = (field.value || "").trim();
            if (text) {
                details.appendChild(createField(field.label, text));
            }
        });

        if (details.children.length > 0) {
            card.appendChild(details);
        }

        container.appendChild(card);
    });
}

async function loadProjects() {
    projectsState.status = "loading";
    renderProjects();

    try {
        const response = await fetch(PROJECTS_API);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        projectsState.items = Array.isArray(data) ? data : [];
        projectsState.status = "ready";
    } catch {
        projectsState.items = [];
        projectsState.status = "error";
    }

    renderProjects();
}

setupLanguageControls();
setupThemeToggle();
setupMobileMenu();
setupCopyEmail();
loadProjects();
