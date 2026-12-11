const API_URL = "http://localhost:3000/api/projects";
const STORAGE_THEME_KEY = "portfolio-theme";

const projectForm = document.getElementById("project-form");
const submitButton = document.getElementById("submit-project");
const formFeedback = document.getElementById("form-feedback");
const projectList = document.getElementById("admin-project-list");
const refreshButton = document.getElementById("refresh-projects");
const themeToggle = document.getElementById("admin-theme-toggle");

function setFeedback(message, isError = false) {
    if (!formFeedback) return;
    formFeedback.textContent = message;
    formFeedback.classList.toggle("is-error", isError);
}

function setupAdminTheme() {
    if (!themeToggle) return;

    function syncLabel() {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        themeToggle.setAttribute("aria-pressed", String(isDark));
        themeToggle.textContent = isDark ? "Mode Terang" : "Mode Gelap";
    }

    themeToggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try {
            localStorage.setItem(STORAGE_THEME_KEY, next);
        } catch {
            // Ignore storage restriction.
        }
        syncLabel();
    });

    syncLabel();
}

function renderListMessage(text) {
    if (!projectList) return;
    projectList.textContent = "";

    const box = document.createElement("div");
    box.className = "state-box";

    const p = document.createElement("p");
    p.textContent = text;
    box.appendChild(p);
    projectList.appendChild(box);
}

async function deleteProject(id, buttonEl) {
    const confirmed = window.confirm("Hapus proyek ini secara permanen?");
    if (!confirmed) return;

    if (buttonEl) {
        buttonEl.disabled = true;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        setFeedback("Proyek berhasil dihapus.");
        await loadProjects();
    } catch {
        setFeedback("Gagal menghapus proyek. Periksa koneksi backend.", true);
        if (buttonEl) {
            buttonEl.disabled = false;
        }
    }
}

async function loadProjects() {
    if (!projectList) return;

    projectList.setAttribute("aria-busy", "true");
    renderListMessage("Memuat daftar proyek...");

    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const projects = await response.json();
        projectList.textContent = "";

        if (!Array.isArray(projects) || projects.length === 0) {
            renderListMessage("Belum ada proyek yang tersimpan.");
            return;
        }

        projects.forEach((project) => {
            const item = document.createElement("article");
            item.className = "admin-project-item";

            const info = document.createElement("div");
            const title = document.createElement("h3");
            title.textContent = project.title || "Tanpa Judul";

            const category = document.createElement("p");
            category.className = "admin-project-category";
            category.textContent = (project.category || "").trim() || "Umum";

            info.appendChild(title);
            info.appendChild(category);

            const deleteBtn = document.createElement("button");
            deleteBtn.type = "button";
            deleteBtn.className = "btn btn-danger btn-compact";
            deleteBtn.textContent = "Hapus";
            deleteBtn.addEventListener("click", () => deleteProject(project.id, deleteBtn));

            item.appendChild(info);
            item.appendChild(deleteBtn);
            projectList.appendChild(item);
        });
    } catch {
        renderListMessage("Gagal memuat proyek. Pastikan server backend di http://localhost:3000 aktif.");
    } finally {
        projectList.setAttribute("aria-busy", "false");
    }
}

if (projectForm) {
    projectForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const titleInput = document.getElementById("title");
        const titleValue = titleInput ? titleInput.value.trim() : "";

        if (!titleValue) {
            setFeedback("Judul proyek wajib diisi.", true);
            if (titleInput) titleInput.focus();
            return;
        }

        const payload = {
            title: titleValue,
            category: document.getElementById("category").value.trim(),
            problem: document.getElementById("problem").value.trim(),
            solution: document.getElementById("solution").value.trim(),
            technologies: document.getElementById("technologies").value.trim(),
            result: document.getElementById("result").value.trim()
        };

        if (submitButton) {
            submitButton.disabled = true;
        }
        setFeedback("Menyimpan proyek...");

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            projectForm.reset();
            setFeedback("Proyek berhasil ditambahkan.");
            await loadProjects();
        } catch {
            setFeedback("Gagal menyimpan proyek. Pastikan backend dan PostgreSQL berjalan.", true);
        } finally {
            if (submitButton) {
                submitButton.disabled = false;
            }
        }
    });
}

if (refreshButton) {
    refreshButton.addEventListener("click", loadProjects);
}

setupAdminTheme();
loadProjects();
