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
        description:
            "Implementation of network and infrastructure monitoring using PRTG and Zabbix.",
        technologies:
            "PRTG · Zabbix · SNMP · Networking"
    },

    {
        title: "Linux Server & PostgreSQL",
        description:
            "Linux server infrastructure and PostgreSQL database environment.",
        technologies:
            "Linux · Ubuntu · PostgreSQL · SQL"
    },

    {
        title: "Business Process Digitalization",
        description:
            "Digitalization and automation of previously manual business processes.",
        technologies:
            "Automation · n8n · Python · API"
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
            ${project.description}
        </p>

        <p>
            ${project.technologies}
        </p>
    `;

    projectContainer.appendChild(card);

});