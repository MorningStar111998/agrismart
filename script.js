/* AgriSmart BF — interactions */

(function () {
  var reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Apparition des blocs au défilement
  var blocs = document.querySelectorAll(".rev");
  if (reduit || !("IntersectionObserver" in window)) {
    blocs.forEach(function (el) {
      el.classList.add("vu");
    });
  } else {
    var io = new IntersectionObserver(
      function (entrees) {
        entrees.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("vu");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14 },
    );
    blocs.forEach(function (el) {
      io.observe(el);
    });
  }

  // Signature du hero : le relevé descend, le SMS arrive
  var sms = document.getElementById("sms");
  if (sms) {
    if (reduit) {
      sms.classList.add("vu");
    } else {
      setTimeout(function () {
        sms.classList.add("vu");
      }, 1100);
    }
  }

  // Le formulaire n'est pas encore branché sur un service d'envoi
  var f = document.querySelector("form");
  if (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      // TODO : brancher sur Formspree, Netlify Forms, ou votre backend Node
      console.log("Formulaire à brancher");
    });
  }
})();


  // Menu mobile
  var burger = document.getElementById("burger");
  var menu = document.getElementById("menu-principal");
  var fond = document.querySelectorAll("main, footer");

  function ouvrirMenu() {
    burger.setAttribute("aria-expanded", "true");
    burger.setAttribute("aria-label", "Fermer le menu");
    menu.classList.add("ouvert");
    document.body.classList.add("menu-ouvert");
    fond.forEach(function (el) {
      el.inert = true;
    });
    menu.querySelector("a").focus();
  }

  function fermerMenu(rendreFocus) {
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Ouvrir le menu");
    menu.classList.remove("ouvert");
    document.body.classList.remove("menu-ouvert");
    fond.forEach(function (el) {
      el.inert = false;
    });
    if (rendreFocus) burger.focus();
  }

  if (burger && menu) {
    burger.addEventListener("click", function () {
      if (burger.getAttribute("aria-expanded") === "true") fermerMenu(false);
      else ouvrirMenu();
    });

    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) fermerMenu(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") {
        fermerMenu(true);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 940 && burger.getAttribute("aria-expanded") === "true") {
        fermerMenu(false);
      }
    });
  }