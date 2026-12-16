/* SALOMON — interactions légères, sans dépendance. */
(function () {
  "use strict";

  /* --- navigation mobile ------------------------------------------------ */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Fermer" : "Menu";
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Menu";
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Menu";
        toggle.focus();
      }
    });
  }

  /* --- en-tête au défilement ------------------------------------------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* --- apparition progressive ------------------------------------------
     Les blocs restent visibles par défaut. On ne masque que ceux situés
     sous la ligne de flottaison, pour éviter tout contenu invisible si le
     script ne s'exécute pas ou si l'observateur tarde. */
  var reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove("is-pending");
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add("is-pending");
        observer.observe(el);
      }
    });
  }

  /* --- année du pied de page ------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* --- composition d'e-mail (aucune donnée envoyée à un serveur) ------- */
  var form = document.getElementById("contact-form");
  if (form) {
    /* présélection de l'objet depuis ?sujet=... (liens des offres) */
    var wanted = null;
    try {
      wanted = new URLSearchParams(window.location.search).get("sujet");
    } catch (err) {
      wanted = null;
    }
    if (wanted) {
      var select = form.querySelector('[name="sujet"]');
      if (select) {
        for (var i = 0; i < select.options.length; i++) {
          if (select.options[i].value.toLowerCase() === wanted.toLowerCase()) {
            select.selectedIndex = i;
            break;
          }
        }
      }
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var get = function (name) {
        var field = form.querySelector('[name="' + name + '"]');
        return field ? field.value.trim() : "";
      };
      var name = get("name");
      var org = get("organisation");
      var subject = get("sujet") || "Demande de contact";
      var message = get("message");
      var lines = [
        "Nom : " + (name || "—"),
        "Organisation : " + (org || "—"),
        "",
        message || "(message à compléter)"
      ];
      var href = "mailto:salomon.research@gmail.com"
        + "?subject=" + encodeURIComponent("[SALOMON] " + subject)
        + "&body=" + encodeURIComponent(lines.join("\n"));
      var status = document.getElementById("form-status");
      if (status) {
        status.textContent = "Ouverture de votre messagerie… Si rien ne se passe, écrivez à salomon.research@gmail.com.";
      }
      window.location.href = href;
    });
  }
})();
