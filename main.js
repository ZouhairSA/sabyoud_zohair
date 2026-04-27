/* ----- NAVIGATION BAR FUNCTION ----- */
function downloadCV() {
  window.location.href = "/pdf/Zohair_Sabyoud_AI_Engineer.pdf";
}

function myMenuFunction() {
  var menuBtn = document.getElementById("myNavMenu");

  if (menuBtn.className === "nav-menu") {
    menuBtn.className += " responsive";
  } else {
    menuBtn.className = "nav-menu";
  }
}

/* ----- ADD SHADOW ON NAVIGATION BAR WHILE SCROLLING ----- */
window.onscroll = function () { headerShadow() };

function headerShadow() {
  const navHeader = document.getElementById("header");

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

/* ----- TYPING EFFECT ----- */
var typingEffect = new Typed(".typedText", {
  strings: [
    "Computer Science and AI Engineering Student",
    "Specialized in Cybersecurity, Data, and AI",
    "Passionate about Technological Innovation"
  ],
  loop: true,
  typeSpeed: 100,
  backSpeed: 80,
  backDelay: 2000
});

/* ----- ## -- SCROLL REVEAL ANIMATION -- ## ----- */
const sr = ScrollReveal({
  origin: "top",
  distance: "80px",
  duration: 2000,
  reset: true
});

/* -- HOME -- */
sr.reveal(".featured-text-card", {});
sr.reveal(".featured-name", { delay: 100 });
sr.reveal(".featured-text-info", { delay: 200 });
sr.reveal(".featured-text-btn", { delay: 200 });
sr.reveal(".social_icons", { delay: 200 });
sr.reveal(".featured-image", { delay: 300 });

/* -- PROJECT BOX -- */
sr.reveal(".project-box", { interval: 200 });

/* -- HEADINGS -- */
sr.reveal(".top-header", {});

/* -- ABOUT INFO & CONTACT INFO -- */
const srLeft = ScrollReveal({
  origin: "left",
  distance: "80px",
  duration: 2000,
  reset: true
});

srLeft.reveal(".about-info", { delay: 100 });
srLeft.reveal(".contact-info", { delay: 100 });

/* -- ABOUT SKILLS & FORM BOX -- */
const srRight = ScrollReveal({
  origin: "right",
  distance: "80px",
  duration: 2000,
  reset: true
});

srRight.reveal(".skills-box", { delay: 100 });
srRight.reveal(".form-control", { delay: 100 });

/* ----- CHANGE ACTIVE LINK ----- */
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

document.addEventListener("DOMContentLoaded", function () {
  emailjs.init("hB9IstJutB0xpEhNu");

  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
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
        function (response) {
          console.log("Succes!", response);
          alert("Message envoye avec succes !");
        },
        function (error) {
          console.log("Echec:", error);
          alert("Erreur d'envoi : " + error.text);
        }
      );
    });
  }

  initTheme();
  initProjectModal();
});

// Fonction pour gerer le changement de theme
function toggleTheme() {
  const themeIcon = document.getElementById("theme-icon");

  if (document.documentElement.getAttribute("data-theme") === "dark") {
    document.documentElement.setAttribute("data-theme", "light");
    themeIcon.className = "uil uil-sun";
    localStorage.setItem("theme", "light");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    themeIcon.className = "uil uil-moon";
    localStorage.setItem("theme", "dark");
  }
}

// Fonction pour initialiser le theme au chargement de la page
function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  const themeIcon = document.getElementById("theme-icon");

  document.documentElement.setAttribute("data-theme", savedTheme);

  if (!themeIcon) {
    return;
  }

  if (savedTheme === "dark") {
    themeIcon.className = "uil uil-moon";
  } else {
    themeIcon.className = "uil uil-sun";
  }
}

function initProjectModal() {
  const modal = document.getElementById("projectModal");
  const modalTitle = document.getElementById("projectModalTitle");
  const modalImage = document.getElementById("projectModalImage");
  const modalText = document.getElementById("projectModalText");
  const modalLink = document.getElementById("projectModalLink");
  const modalClose = document.getElementById("projectModalClose");
  const projectCards = document.querySelectorAll("#projects .certification-card");

  if (!modal || !modalTitle || !modalImage || !modalText || !modalLink || !modalClose || !projectCards.length) {
    return;
  }

  let lastFocusedCard = null;

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");

    if (lastFocusedCard) {
      lastFocusedCard.focus();
    }
  }

  function openModal(card) {
    const image = card.querySelector(".certification-img img");
    const title = card.querySelector("h3");
    const paragraphs = Array.from(card.querySelectorAll("p"));
    const projectLink = card.querySelector("a.project-btn");

    if (!image || !title || !projectLink) {
      return;
    }

    modalTitle.textContent = title.textContent.trim();
    modalImage.src = image.src;
    modalImage.alt = image.alt || title.textContent.trim();
    modalText.innerHTML = paragraphs.map((paragraph) => `<p>${paragraph.innerHTML}</p>`).join("");
    modalLink.href = projectLink.href;
    modalLink.innerHTML = projectLink.innerHTML;

    lastFocusedCard = card;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modalClose.focus();
  }

  projectCards.forEach((card) => {
    card.classList.add("is-clickable");
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Open details for ${card.querySelector("h3")?.textContent.trim() || "project"}`);

    const externalLink = card.querySelector("a.project-btn");
    if (externalLink) {
      externalLink.addEventListener("click", (event) => {
        event.stopPropagation();
      });
    }

    const detailsButton = document.createElement("button");
    detailsButton.type = "button";
    detailsButton.className = "project-btn project-details-btn";
    detailsButton.textContent = "Read Details";
    detailsButton.addEventListener("click", (event) => {
      event.stopPropagation();
      openModal(card);
    });

    card.appendChild(detailsButton);

    card.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        return;
      }

      openModal(card);
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openModal(card);
      }
    });
  });

  modal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close-modal")) {
      closeModal();
    }
  });

  modalClose.addEventListener("click", closeModal);

  document.addEventListener("keydown", (event) => {
    if (!modal.hidden && event.key === "Escape") {
      closeModal();
    }
  });
}
