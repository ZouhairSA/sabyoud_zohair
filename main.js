/* ----- NAVIGATION BAR FUNCTION ----- */
function downloadCV() {
  // window.location.href = '/pdf/cv.pdf';
  window.location.href = '/pdf/Sabyoud-Zohair.pdf';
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
    // "Full Stack Web Developer",
    "Passionate about Technological Innovation"
  ],
  loop: true,
  typeSpeed: 100,
  backSpeed: 80,
  backDelay: 2000
})

/* ----- ## -- SCROLL REVEAL ANIMATION -- ## ----- */
const sr = ScrollReveal({
  origin: 'top',
  distance: '80px',
  duration: 2000,
  reset: true
})

/* -- HOME -- */
sr.reveal('.featured-text-card', {})
sr.reveal('.featured-name', { delay: 100 })
sr.reveal('.featured-text-info', { delay: 200 })
sr.reveal('.featured-text-btn', { delay: 200 })
sr.reveal('.social_icons', { delay: 200 })
sr.reveal('.featured-image', { delay: 300 })

/* -- PROJECT BOX -- */
sr.reveal('.project-box', { interval: 200 })

/* -- HEADINGS -- */
sr.reveal('.top-header', {})

/* -- ABOUT INFO & CONTACT INFO -- */
const srLeft = ScrollReveal({
  origin: 'left',
  distance: '80px',
  duration: 2000,
  reset: true
})

srLeft.reveal('.about-info', { delay: 100 })
srLeft.reveal('.contact-info', { delay: 100 })

/* -- ABOUT SKILLS & FORM BOX -- */
const srRight = ScrollReveal({
  origin: 'right',
  distance: '80px',
  duration: 2000,
  reset: true
})

srRight.reveal('.skills-box', { delay: 100 })
srRight.reveal('.form-control', { delay: 100 })

/* ----- CHANGE ACTIVE LINK ----- */
const sections = document.querySelectorAll('section[id]')

function scrollActive() {
  const scrollY = window.scrollY;

  sections.forEach(current => {
    const sectionHeight = current.offsetHeight,
      sectionTop = current.offsetTop - 50,
      sectionId = current.getAttribute('id')

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.add('active-link')
    } else {
      document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.remove('active-link')
    }
  })
}

window.addEventListener('scroll', scrollActive)



// function sendEmail(event) {
//   event.preventDefault();

//   const name = document.getElementById('name').value.trim();
//   const email = document.getElementById('email').value.trim();
//   const message = document.getElementById('message').value.trim();

//   // Afficher les données avant l'envoi
//   console.log("Tentative d'envoi avec:", {
//       service_id: 'service_md72539',
//       template_id: 'template_34tgm6a',
//       data: {
//           from_name: name,
//           from_email: email,
//           message: message,
//           to_name: 'Zohair sabyoud',
//           reply_to: email // Ajout important pour la réponse
//       }
//   });

//   emailjs.send(
//       'service_md72539',
//       'template_34tgm6a',
//       {
//           from_name: name,
//           from_email: email,
//           message: message,
//           to_name: 'SABYOUD ZOHAIR',
//           reply_to: email, // Ajout important
//           to_email: 'sabyoudzo@gmail.com' // Ajoutez explicitement votre email
//       }
//   ).then(
//       function(response) {
//           console.log("Succès!", response);
//           Swal.fire({
//               icon: 'success',
//               title: 'Envoyé!',
//               text: 'Message envoyé avec succès! ID: ' + response.status
//           });
//       },
//       function(error) {
//           console.log("Échec:", error);
//           Swal.fire({
//               icon: 'error',
//               title: 'Erreur',
//               text: 'Erreur d\'envoi: ' + error.text
//           });
//       }
//   );
// }
// document.addEventListener("DOMContentLoaded", function () {
//   emailjs.init("service_0xqe2oa"); // Remplace par ta vraie Public Key

//   document.getElementById("contactForm").addEventListener("submit", function (event) {
//     event.preventDefault();

//     const name = document.getElementById("firstName").value.trim();
//     const email = document.getElementById("email").value.trim();
//     const message = document.getElementById("message").value.trim();

//     emailjs.send("service_0xqe2oa", "template_kf76oy6", {
//       from_name: name,
//       from_email: email,
//       message: message,
//       to_name: "SABYOUD ZOHAIR",
//       reply_to: email,
//       to_email: "z.sabyoud@hestim.ma"
//     }).then(
//       function (response) {
//         console.log("Succès!", response);
//         alert("Message envoyé avec succès !");
//       },
//       function (error) {
//         console.log("Échec:", error);
//         alert("Erreur d'envoi : " + error.text);
//       }
//     );
//   });
// });


document.addEventListener("DOMContentLoaded", function () {
  emailjs.init("hB9IstJutB0xpEhNu"); // Remplace avec ta vraie Public Key

  document.getElementById("contactForm").addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("firstName").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      emailjs.send("service_0xqe2oa", "template_kf76oy6", {  // Remplace par ton vrai Service ID et Template ID
          from_name: name,
          from_email: email,
          message: message,
          to_name: "SABYOUD ZOHAIR",
          reply_to: email,
          to_email: "z.sabyoud@hestim.ma"
      }).then(
          function (response) {
              console.log("Succès!", response);
              alert("Message envoyé avec succès !");
          },
          function (error) {
              console.log("Échec:", error);
              alert("Erreur d'envoi : " + error.text);
          }
      );
  });
});



  
// Fonction pour gérer le changement de thème
function toggleTheme() {
  // Récupérer l'élément body
  const body = document.body;
  // Récupérer l'icône du thème
  const themeIcon = document.getElementById('theme-icon');

  // Vérifier le thème actuel
  if (document.documentElement.getAttribute('data-theme') === 'dark') {
    // Passer au thème clair
    document.documentElement.setAttribute('data-theme', 'light');
    themeIcon.className = 'uil uil-sun';
    // Sauvegarder la préférence
    localStorage.setItem('theme', 'light');
  } else {
    // Passer au thème sombre
    document.documentElement.setAttribute('data-theme', 'dark');
    themeIcon.className = 'uil uil-moon';
    // Sauvegarder la préférence
    localStorage.setItem('theme', 'dark');
  }
}

// Fonction pour initialiser le thème au chargement de la page
function initTheme() {
  // Récupérer le thème sauvegardé ou utiliser le thème clair par défaut
  const savedTheme = localStorage.getItem('theme') || 'light';
  const themeIcon = document.getElementById('theme-icon');

  // Appliquer le thème sauvegardé
  document.documentElement.setAttribute('data-theme', savedTheme);

  // Mettre à jour l'icône
  if (savedTheme === 'dark') {
    themeIcon.className = 'uil uil-moon';
  } else {
    themeIcon.className = 'uil uil-sun';
  }
}

// Appeler initTheme au chargement de la page
document.addEventListener('DOMContentLoaded', initTheme);