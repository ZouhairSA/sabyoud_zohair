const translations = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "actions.downloadCv": "Download CV",
    "actions.hireMe": "Hire Me",
    "actions.scrollDown": "Scroll Down",
    "actions.send": "Send",
    "hero.prefix": "I'm",
    "hero.description": "Computer Science and AI Engineering Student | Specialized in Cybersecurity, Data, and AI | Full Stack Web Developer | Passionate about technological innovation and solving complex challenges.",
    "about.title": "My introduction",
    "about.description": "Computer Science and AI Engineering student specialized in Cybersecurity, Data, and AI. I build reliable web, cloud, and AI solutions with a strong focus on performance, security, and real-world impact.",
    "skills.backend": "Backend",
    "skills.cybersecurity": "Cybersecurity",
    "skills.aiData": "AI & Data",
    "skills.devops": "DevOps & Cloud",
    "skills.database": "Database",
    "projects.title": "Projects",
    "projects.subtitle": "Selected work across cybersecurity, AI, and full-stack engineering.",
    "projects.modalLabel": "Project Details",
    "projects.viewProject": "View Project",
    "projects.readDetails": "Read Details",
    "projects.cardHint": "Click for details",
    "contact.title": "Contact Me",
    "contact.subtitle": "Got an idea? Let's build something meaningful together.",
    "contact.cardTitle": "Contact me",
    "form.firstName": "First Name",
    "form.lastName": "Last Name",
    "form.email": "Email",
    "form.message": "Message",
    "alerts.success": "Message sent successfully!",
    "alerts.error": "Sending failed: ",
    typed: [
      "Computer Science and AI Engineering Student",
      "Cybersecurity, Data, and AI Specialist",
      "Full Stack Developer"
    ]
  },
  fr: {
    "nav.home": "Accueil",
    "nav.about": "À propos",
    "nav.projects": "Projets",
    "nav.contact": "Contact",
    "actions.downloadCv": "Télécharger le CV",
    "actions.hireMe": "Me contacter",
    "actions.scrollDown": "Défiler",
    "actions.send": "Envoyer",
    "hero.prefix": "Je suis",
    "hero.description": "Étudiant en génie informatique et intelligence artificielle | Spécialisé en cybersécurité, data et IA | Développeur full stack | Passionné par l’innovation technologique et la résolution de problèmes complexes.",
    "about.title": "Mon profil",
    "about.description": "Étudiant en génie informatique et intelligence artificielle, spécialisé en cybersécurité, data et IA. Je conçois des solutions web, cloud et IA fiables avec un fort accent sur la performance, la sécurité et l’impact concret.",
    "skills.backend": "Backend",
    "skills.cybersecurity": "Cybersécurité",
    "skills.aiData": "IA & Data",
    "skills.devops": "DevOps & Cloud",
    "skills.database": "Base de données",
    "projects.title": "Projets",
    "projects.subtitle": "Une sélection de projets en cybersécurité, IA et développement full stack.",
    "projects.modalLabel": "Détails du projet",
    "projects.viewProject": "Voir le projet",
    "projects.readDetails": "Lire les détails",
    "projects.cardHint": "Cliquer pour voir",
    "contact.title": "Contact",
    "contact.subtitle": "Vous avez une idée ? Construisons quelque chose d’utile ensemble.",
    "contact.cardTitle": "Me contacter",
    "form.firstName": "Prénom",
    "form.lastName": "Nom",
    "form.email": "Email",
    "form.message": "Message",
    "alerts.success": "Message envoyé avec succès !",
    "alerts.error": "Échec de l’envoi : ",
    typed: [
      "Étudiant en génie informatique et IA",
      "Spécialiste cybersécurité, data et IA",
      "Développeur full stack"
    ]
  }
};

const projects = [
  {
    image: "./images/HoneyPot.png",
    icon: "uil-linkedin",
    link: "https://www.linkedin.com/posts/sabyoud-zohair-a5635920a_cybersecurity-soc-honeypot-ugcPost-7454563464531935232-eW26?utm_source=share&utm_medium=member_desktop&rcm=ACoAADUW26IBTHW2-JTWVVjn89fDbC8K9TC-0AQ",
    title: {
      en: "Cloud SSH Honeypot & SOC Monitoring",
      fr: "Cloud SSH Honeypot & supervision SOC"
    },
    short: {
      en: "Cloud-based SSH honeypot on AWS to simulate attacks, capture behavior, and feed a real-time monitoring workflow.",
      fr: "Honeypot SSH sur AWS pour simuler des attaques, capturer le comportement des attaquants et alimenter une supervision en temps réel."
    },
    details: {
      en: [
        "Designed and deployed a cloud-based SSH honeypot on AWS using Cowrie to simulate real cyber attacks and capture attacker behavior.",
        "Integrated ELK Stack dashboards and Python automation for alerts, reporting, and security insights in a SOC-style workflow."
      ],
      fr: [
        "Conception et déploiement d’un honeypot SSH cloud sur AWS avec Cowrie afin de simuler de vraies attaques et observer le comportement des attaquants.",
        "Intégration de dashboards ELK et d’une couche d’automatisation Python pour les alertes, les rapports et l’analyse de sécurité dans une logique SOC."
      ]
    }
  },
  {
    image: "./images/Fire_ML_Ops_AWS.png",
    icon: "uil-linkedin",
    link: "https://www.linkedin.com/posts/sabyoud-zohair-a5635920a_mlops-iaenproduction-computervision-activity-7412455158074335232-K3bt?utm_source=share&utm_medium=member_desktop&rcm=ACoAADUW26IBTHW2-JTWVVjn89fDbC8K9TC-0AQ",
    title: {
      en: "End-to-End MLOps Pipeline on AWS | YOLO",
      fr: "Pipeline MLOps de bout en bout sur AWS | YOLO"
    },
    short: {
      en: "Production-ready MLOps pipeline for a computer vision model with Docker, CI/CD, Flask API, and AWS deployment.",
      fr: "Pipeline MLOps prêt pour la production pour un modèle de vision par ordinateur avec Docker, CI/CD, API Flask et déploiement AWS."
    },
    details: {
      en: [
        "Built a complete MLOps architecture around a YOLO computer vision model, from training to automated deployment.",
        "Used Docker, GitHub Actions, Flask REST API, and AWS EC2 to support repeatable deployment and real-time inference."
      ],
      fr: [
        "Mise en place d’une architecture MLOps complète autour d’un modèle YOLO, depuis l’entraînement jusqu’au déploiement automatisé.",
        "Utilisation de Docker, GitHub Actions, d’une API Flask REST et d’AWS EC2 pour un déploiement répétable et une inférence en temps réel."
      ]
    }
  },
  {
    image: "./images/M1.jpg",
    icon: "uil-linkedin",
    link: "https://www.linkedin.com/posts/sabyoud-zohair-a5635920a_cybersecurity-soc-wazuh-activity-7383464373119512576-eanz?utm_source=share&utm_medium=member_desktop&rcm=ACoAADUW26IBTHW2-JTWVVjn89fDbC8K9TC-0AQ",
    title: {
      en: "Security Operations Center on AWS",
      fr: "Centre d’opérations de sécurité sur AWS"
    },
    short: {
      en: "SOC architecture on AWS integrating Suricata, Wazuh, and ELK for detection, logging, and security monitoring.",
      fr: "Architecture SOC sur AWS intégrant Suricata, Wazuh et ELK pour la détection, la journalisation et la supervision sécurité."
    },
    details: {
      en: [
        "Designed and deployed a full SOC architecture on AWS for intrusion detection and centralized log analysis.",
        "Combined Suricata, Wazuh, and ELK Stack to improve visibility across cloud infrastructure."
      ],
      fr: [
        "Conception et déploiement d’une architecture SOC complète sur AWS pour la détection d’intrusions et l’analyse centralisée des logs.",
        "Association de Suricata, Wazuh et ELK Stack afin d’améliorer la visibilité sur l’infrastructure cloud."
      ]
    }
  },
  {
    image: "./images/S8_Ttriche.png",
    icon: "uil-linkedin",
    link: "https://www.linkedin.com/in/sabyoud-zohair-a5635920a/",
    title: {
      en: "Automatic Cheating Detection System",
      fr: "Système automatique de détection de triche"
    },
    short: {
      en: "Real-time cheating detection from surveillance footage using object detection with React, MongoDB, and Firebase.",
      fr: "Détection de triche en temps réel à partir de vidéos de surveillance avec object detection, React, MongoDB et Firebase."
    },
    details: {
      en: [
        "Developed a monitoring solution able to detect suspicious exam behavior such as phone use from camera feeds.",
        "The stack combined React JS on the front end with MongoDB and Firebase services for data handling."
      ],
      fr: [
        "Développement d’une solution de supervision capable de détecter des comportements suspects pendant les examens, comme l’utilisation du téléphone.",
        "La solution combine React JS en front end avec MongoDB et Firebase pour la gestion des données."
      ]
    }
  },
  {
    image: "./images/images01.png",
    icon: "uil-external-link-alt",
    link: "https://lnkd.in/e3W9tDYV",
    title: {
      en: "IoT Drowsiness Detection System",
      fr: "Système IoT de détection de somnolence"
    },
    short: {
      en: "Smart drowsiness detection using MediaPipe, PyQt5, and Arduino alerts to detect blinks, yawns, and microsleep.",
      fr: "Détection intelligente de la somnolence avec MediaPipe, PyQt5 et alertes Arduino pour repérer clignements, bâillements et microsommeil."
    },
    details: {
      en: [
        "Built a real-time drowsiness detection solution using computer vision and a desktop interface.",
        "Connected MediaPipe analysis with Arduino buzzer alerts to notify dangerous fatigue events."
      ],
      fr: [
        "Réalisation d’une solution de détection de somnolence en temps réel avec vision par ordinateur et interface desktop.",
        "Connexion de l’analyse MediaPipe à des alertes Arduino pour signaler les situations de fatigue dangereuse."
      ]
    }
  },
  {
    image: "./images/P4.png",
    icon: "uil-linkedin",
    link: "https://www.linkedin.com/posts/sabyoud-zohair-a5635920a_computervision-crowddetection-ai-activity-7245400090779992064-7jaK?utm_source=share&utm_medium=member_desktop&rcm=ACoAADUW26IBTHW2-JTWVVjn89fDbC8K9TC-0AQ",
    title: {
      en: "Crowd Detection",
      fr: "Détection de foule"
    },
    short: {
      en: "Real-time crowd detection model optimized to identify dense areas and support situational awareness.",
      fr: "Modèle de détection de foule en temps réel optimisé pour identifier les zones denses et aider à la surveillance."
    },
    details: {
      en: [
        "Trained and tested a computer vision model focused on crowd density identification.",
        "The goal was to improve visibility in high-density public scenes in real time."
      ],
      fr: [
        "Entraînement et évaluation d’un modèle de vision par ordinateur centré sur l’identification de densité de foule.",
        "L’objectif était d’améliorer la visibilité en temps réel dans des scènes publiques à forte densité."
      ]
    }
  },
  {
    image: "./images/P3.png",
    icon: "uil-github",
    link: "https://github.com/ZouhairSA/Payment_Service",
    title: {
      en: "Payment Service - Spring Boot & Stripe",
      fr: "Service de paiement - Spring Boot & Stripe"
    },
    short: {
      en: "Secure payment service built with Spring Boot and Stripe for smooth transaction management.",
      fr: "Service de paiement sécurisé développé avec Spring Boot et Stripe pour une gestion fluide des transactions."
    },
    details: {
      en: [
        "Created a backend payment service focused on security and simplicity.",
        "Integrated Stripe to handle modern online payments inside a Spring Boot application."
      ],
      fr: [
        "Création d’un service de paiement backend centré sur la sécurité et la simplicité.",
        "Intégration de Stripe pour gérer les paiements en ligne dans une application Spring Boot."
      ]
    }
  },
  {
    image: "./images/P9.jpg",
    icon: "uil-linkedin",
    link: "https://www.linkedin.com/posts/sabyoud-zohair-a5635920a_stage-capgemini-hestim-activity-7222753022815211522-kmqO?utm_source=share&utm_medium=member_desktop&rcm=ACoAADUW26IBTHW2-JTWVVjn89fDbC8K9TC-0AQ",
    title: {
      en: "Web Application for Technical Qualification",
      fr: "Application web de qualification technique"
    },
    short: {
      en: "Web application developed for the technical qualification of new recruits during my Capgemini internship.",
      fr: "Application web développée pour la qualification technique des nouvelles recrues durant mon stage chez Capgemini."
    },
    details: {
      en: [
        "Designed a web application used to support candidate technical qualification workflows.",
        "This project was delivered during my Capgemini internship and academic defense at HESTIM."
      ],
      fr: [
        "Conception d’une application web pour accompagner le processus de qualification technique des candidats.",
        "Ce projet a été réalisé durant mon stage chez Capgemini et ma soutenance à HESTIM."
      ]
    }
  }
];

let currentLanguage = localStorage.getItem("language") || "en";
let typedInstance = null;
let activeProjectIndex = null;

function downloadCV() {
  window.location.href = "/pdf/Zohair_Sabyoud_AI_Engineer.pdf";
}

function myMenuFunction() {
  const menuBtn = document.getElementById("myNavMenu");
  menuBtn.className = menuBtn.className === "nav-menu" ? "nav-menu responsive" : "nav-menu";
}

window.onscroll = function () {
  headerShadow();
};

function headerShadow() {
  const navHeader = document.getElementById("header");

  if (!navHeader) {
    return;
  }

  if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
    navHeader.style.boxShadow = "0 1px 6px rgba(0, 0, 0, 0.1)";
    navHeader.style.height = "70px";
    navHeader.style.lineHeight = "70px";
  } else {
    navHeader.style.boxShadow = "none";
    navHeader.style.height = "90px";
    navHeader.style.lineHeight = "90px";
  }
}

const sr = ScrollReveal({
  origin: "top",
  distance: "80px",
  duration: 2000,
  reset: true
});

sr.reveal(".featured-text-card", {});
sr.reveal(".featured-name", { delay: 100 });
sr.reveal(".featured-text-info", { delay: 200 });
sr.reveal(".featured-text-btn", { delay: 200 });
sr.reveal(".social_icons", { delay: 200 });
sr.reveal(".featured-image", { delay: 300 });
sr.reveal(".top-header", {});

const srLeft = ScrollReveal({
  origin: "left",
  distance: "80px",
  duration: 2000,
  reset: true
});

srLeft.reveal(".about-info", { delay: 100 });
srLeft.reveal(".contact-info", { delay: 100 });

const srRight = ScrollReveal({
  origin: "right",
  distance: "80px",
  duration: 2000,
  reset: true
});

srRight.reveal(".tools-section", { delay: 100 });
srRight.reveal(".contact-panel", { delay: 100 });

const sections = document.querySelectorAll("section[id]");

function scrollActive() {
  const scrollY = window.scrollY;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 50;
    const sectionId = current.getAttribute("id");
    const activeLink = document.querySelector(".nav-menu a[href*=" + sectionId + "]");

    if (!activeLink) {
      return;
    }

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      activeLink.classList.add("active-link");
    } else {
      activeLink.classList.remove("active-link");
    }
  });
}

window.addEventListener("scroll", scrollActive);

function toggleTheme() {
  const themeIcon = document.getElementById("theme-icon");
  const nextTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";

  document.documentElement.setAttribute("data-theme", nextTheme);
  localStorage.setItem("theme", nextTheme);

  if (themeIcon) {
    themeIcon.className = nextTheme === "dark" ? "uil uil-moon" : "uil uil-sun";
  }
}

function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  const themeIcon = document.getElementById("theme-icon");

  document.documentElement.setAttribute("data-theme", savedTheme);

  if (themeIcon) {
    themeIcon.className = savedTheme === "dark" ? "uil uil-moon" : "uil uil-sun";
  }
}

function initTypedText() {
  if (typedInstance) {
    typedInstance.destroy();
  }

  typedInstance = new Typed(".typedText", {
    strings: translations[currentLanguage].typed,
    loop: true,
    typeSpeed: 80,
    backSpeed: 50,
    backDelay: 1700
  });
}

function applyTranslations() {
  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (translations[currentLanguage][key]) {
      element.textContent = translations[currentLanguage][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.getAttribute("data-i18n-placeholder");
    if (translations[currentLanguage][key]) {
      element.setAttribute("placeholder", translations[currentLanguage][key]);
    }
  });

  document.querySelectorAll(".lang-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === currentLanguage);
  });
}

function renderProjects() {
  const projectsGrid = document.getElementById("projectsGrid");

  if (!projectsGrid) {
    return;
  }

  projectsGrid.innerHTML = projects.map((project, index) => {
    const title = project.title[currentLanguage];
    const shortText = project.short[currentLanguage];
    const hint = translations[currentLanguage]["projects.cardHint"];
    const detailsLabel = translations[currentLanguage]["projects.readDetails"];
    const viewLabel = translations[currentLanguage]["projects.viewProject"];

    return `
      <article class="certification-card is-clickable" data-project-index="${index}" data-hint="${hint}" tabindex="0" role="button" aria-label="${title}">
        <div class="certification-img">
          <img src="${project.image}" alt="${title}">
        </div>
        <h3>${title}</h3>
        <p>${shortText}</p>
        <a href="${project.link}" class="project-btn" target="_blank" rel="noopener noreferrer">
          ${viewLabel} <i class="uil ${project.icon}"></i>
        </a>
        <button type="button" class="project-btn project-details-btn">${detailsLabel}</button>
      </article>
    `;
  }).join("");
}

function openProjectModal(index) {
  const modal = document.getElementById("projectModal");
  const modalTitle = document.getElementById("projectModalTitle");
  const modalImage = document.getElementById("projectModalImage");
  const modalText = document.getElementById("projectModalText");
  const modalLink = document.getElementById("projectModalLink");
  const project = projects[index];

  if (!modal || !modalTitle || !modalImage || !modalText || !modalLink || !project) {
    return;
  }

  activeProjectIndex = index;
  modalTitle.textContent = project.title[currentLanguage];
  modalImage.src = project.image;
  modalImage.alt = project.title[currentLanguage];
  modalText.innerHTML = project.details[currentLanguage].map((paragraph) => `<p>${paragraph}</p>`).join("");
  modalLink.href = project.link;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  document.getElementById("projectModalClose").focus();
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal");
  if (!modal) {
    return;
  }

  modal.hidden = true;
  document.body.classList.remove("modal-open");
  activeProjectIndex = null;
}

function refreshOpenModal() {
  if (activeProjectIndex !== null) {
    openProjectModal(activeProjectIndex);
  }
}

function initProjectModal() {
  const projectsGrid = document.getElementById("projectsGrid");
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("projectModalClose");

  if (!projectsGrid || !modal || !modalClose) {
    return;
  }

  projectsGrid.addEventListener("click", (event) => {
    const card = event.target.closest(".certification-card");
    if (!card) {
      return;
    }

    if (event.target.closest("a.project-btn")) {
      event.stopPropagation();
      return;
    }

    openProjectModal(Number(card.dataset.projectIndex));
  });

  projectsGrid.addEventListener("keydown", (event) => {
    const card = event.target.closest(".certification-card");
    if (!card) {
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProjectModal(Number(card.dataset.projectIndex));
    }
  });

  modal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close-modal")) {
      closeProjectModal();
    }
  });

  modalClose.addEventListener("click", closeProjectModal);

  document.addEventListener("keydown", (event) => {
    if (!modal.hidden && event.key === "Escape") {
      closeProjectModal();
    }
  });
}

function setLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem("language", lang);
  applyTranslations();
  renderProjects();
  initTypedText();
  refreshOpenModal();
}

function initLanguageSwitch() {
  document.querySelectorAll(".lang-btn").forEach((button) => {
    button.addEventListener("click", () => {
      setLanguage(button.dataset.lang);
    });
  });
}

function initContactForm() {
  if (!window.emailjs) {
    return;
  }

  emailjs.init("hB9IstJutB0xpEhNu");

  const contactForm = document.getElementById("contactForm");

  if (!contactForm) {
    return;
  }

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("firstName").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    emailjs.send("service_0xqe2oa", "template_kf76oy6", {
      from_name: name,
      from_email: email,
      message: message,
      to_name: "SABYOUD ZOHAIR",
      reply_to: email,
      to_email: "z.sabyoud@hestim.ma"
    }).then(
      function () {
        alert(translations[currentLanguage]["alerts.success"]);
        contactForm.reset();
      },
      function (error) {
        alert(translations[currentLanguage]["alerts.error"] + error.text);
      }
    );
  });
}

document.addEventListener("DOMContentLoaded", function () {
  initTheme();
  applyTranslations();
  renderProjects();
  initTypedText();
  initLanguageSwitch();
  initProjectModal();
  initContactForm();
  scrollActive();
});
