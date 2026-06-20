(function () {
  "use strict";

  /* ---- Year in footer ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Sticky header ---- */
  var header = document.getElementById("siteHeader");
  function onScroll() {
    if (window.scrollY > 24) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
    toggleBackToTop();
    toggleMobileCta();
  }

  /* ---- Mobile nav toggle ---- */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");
  navToggle.addEventListener("click", function () {
    var isOpen = navLinks.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    document.body.style.overflow = isOpen ? "hidden" : "";
  });
  document.querySelectorAll("[data-nav]").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  /* ---- Scroll reveal ---- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---- Animated stat counters ---- */
  var statEls = document.querySelectorAll(".stat-num");
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var duration = 1400;
    var start = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + "+";
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = target + "+";
      }
    }
    window.requestAnimationFrame(step);
  }

  if (statEls.length && "IntersectionObserver" in window) {
    var statObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            statObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    statEls.forEach(function (el) {
      statObserver.observe(el);
    });
  }

  /* ---- FAQ accordion ---- */
  document.querySelectorAll(".faq-question").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq-item");
      var answer = item.querySelector(".faq-answer");
      var isOpen = item.classList.contains("is-open");

      document.querySelectorAll(".faq-item.is-open").forEach(function (openItem) {
        if (openItem !== item) {
          openItem.classList.remove("is-open");
          openItem.querySelector(".faq-question").setAttribute("aria-expanded", "false");
          openItem.querySelector(".faq-answer").style.maxHeight = null;
        }
      });

      if (isOpen) {
        item.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
        answer.style.maxHeight = null;
      } else {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  /* ---- Gallery lightbox ---- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxClose = document.getElementById("lightboxClose");

  document.querySelectorAll(".gallery-item").forEach(function (item) {
    item.addEventListener("click", function () {
      var full = item.getAttribute("data-full");
      var alt = item.getAttribute("data-alt") || "";
      lightboxImg.src = full;
      lightboxImg.alt = alt;
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
    lightboxImg.src = "";
  }
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  /* ---- Back to top ---- */
  var backToTop = document.getElementById("backToTop");
  function toggleBackToTop() {
    backToTop.classList.toggle("is-visible", window.scrollY > 600);
  }
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---- Mobile CTA bar (hidden once the contact form is in view) ---- */
  var mobileCtaBar = document.getElementById("mobileCtaBar");
  var kontaktSection = document.getElementById("kontakt");
  var heroSection = document.getElementById("top");

  function toggleMobileCta() {
    var pastHero = window.scrollY > heroSection.offsetHeight * 0.6;
    var kontaktRect = kontaktSection.getBoundingClientRect();
    var kontaktInView = kontaktRect.top < window.innerHeight * 0.8;
    mobileCtaBar.classList.toggle("is-visible", pastHero && !kontaktInView);
  }

  /* ---- Now that header, backToTop and mobileCtaBar all exist, wire up scroll ---- */
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Lead form submission (Formspree) ---- */
  var FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

  var leadForm = document.getElementById("leadForm");
  var submitBtn = document.getElementById("submitBtn");
  var formStatus = document.getElementById("formStatus");

  function showStatus(type, message) {
    formStatus.textContent = message;
    formStatus.className = "form-status is-visible " + type;
  }

  leadForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!leadForm.checkValidity()) {
      leadForm.reportValidity();
      return;
    }

    if (FORM_ENDPOINT.indexOf("YOUR_FORM_ID") !== -1) {
      showStatus(
        "error",
        "Formular ist noch nicht verbunden. Bitte in js/script.js die Formspree-Endpoint-URL eintragen (siehe README.md)."
      );
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Wird gesendet...";

    var formData = new FormData(leadForm);

    fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData,
    })
      .then(function (response) {
        if (response.ok) {
          leadForm.reset();
          showStatus(
            "success",
            "Vielen Dank! Ihre Anfrage ist bei uns eingegangen – wir melden uns innerhalb von 24 Stunden bei Ihnen."
          );
        } else {
          showStatus(
            "error",
            "Da ist leider etwas schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt an info@infinitystage.de."
          );
        }
      })
      .catch(function () {
        showStatus(
          "error",
          "Da ist leider etwas schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt an info@infinitystage.de."
        );
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "Beratungstermin anfragen";
      });
  });
})();
