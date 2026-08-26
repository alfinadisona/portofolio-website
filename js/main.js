const heroName = document.getElementById("hero-name");
heroName.textContent = "Alfin Adisona - IT Specialist";
console.log(heroName);


const langEN = document.getElementById("lang-en");
const langID = document.getElementById("lang-id");

const heroTitle = document.getElementById("hero-title");
const heroDescription = document.getElementById("hero-description");

langEN.addEventListener("click", function () {

    heroTitle.textContent =
        "IT Support | ERP System Support | Infrastructure & Automation";

    heroDescription.textContent =
        "IT professional focused on ERP systems, infrastructure, networking, cloud, automation and business process digitalization.";

});


langID.addEventListener("click", function () {

    heroTitle.textContent =
        "IT Support | ERP Sistem Support | Infrastruktur & Otomasi";

    heroDescription.textContent =
        "Profesional IT yang berfokus pada sistem ERP, infrastruktur, jaringan, cloud, otomasi dan digitalisasi proses bisnis.";

});

const projects = [
    {
        title: "Network Monitoring Implementation",
        problem:
            "Limited visibility into network and device availability.",
        solution:
            "Implemented network and infrastructure monitoring.",
        technologies:
            "PRTG · Zabbix · SNMP · Networking",
        result:
            "Improved monitoring visibility and troubleshooting."
    },

    {
        title: "Linux Server & PostgreSQL",
        problem:
            "Need for a centralized server and database environment.",
        solution:
            "Configured a Linux server with PostgreSQL.",
        technologies:
            "Linux · Ubuntu · PostgreSQL · SQL",
        result:
            "Provided a structured environment for application services."
    },

    {
        title: "Business Process Digitalization",
        problem:
            "Several operational processes were still performed manually.",
        solution:
            "Introduced digital workflows and automation.",
        technologies:
            "n8n · Python · REST API",
        result:
            "Reduced repetitive manual work."
    }
];

const projectContainer =
    document.getElementById("project-container");

projects.forEach(function (project) {

    const card =
        document.createElement("article");

    card.classList.add("project-card");

    card.innerHTML = `
        <h3>${project.title}</h3>

        <p>
            <strong>Problem:</strong>
            ${project.problem}
        </p>

        <p>
            <strong>Solution:</strong>
            ${project.solution}
        </p>

        <p>
            <strong>Technology:</strong>
            ${project.technologies}
        </p>

        <p>
            <strong>Result:</strong>
            ${project.result}
        </p>
    `;

    projectContainer.appendChild(card);
});

const menuToggle =
    document.getElementById("menu-toggle");

const navLinks =
    document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});

const navItems =
    document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});