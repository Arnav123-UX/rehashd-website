// REHASHD showcase - interactions
// Mobile menu, contact form (mailto compose), scroll reveal, footer year.

(function () {
  "use strict";

  // ---- mobile menu ----
  var toggle = document.getElementById("menuToggle");
  var menu = document.getElementById("mobileMenu");
  var closeBtn = document.getElementById("menuClose");

  function setMenu(open) {
    menu.hidden = !open;
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }

  toggle.addEventListener("click", function () { setMenu(true); });
  closeBtn.addEventListener("click", function () { setMenu(false); });
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menu.hidden) setMenu(false);
  });

  // ---- contact form: compose an email to the maison ----
  var form = document.getElementById("contactForm");
  var error = document.getElementById("formError");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("cfName").value.trim();
    var email = document.getElementById("cfEmail").value.trim();
    var message = document.getElementById("cfMessage").value.trim();
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailOk || !message) {
      error.hidden = false;
      return;
    }
    error.hidden = true;

    var subject = "Website enquiry from " + name;
    var body = message + "\n\n- " + name + " (" + email + ")";
    window.location.href =
      "mailto:info@rehashd.com?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  });

  // ---- reveal on scroll ----
  var cards = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    cards.forEach(function (c) { io.observe(c); });
  } else {
    cards.forEach(function (c) { c.classList.add("in"); });
  }

  // ---- footer year ----
  document.getElementById("year").textContent = String(new Date().getFullYear());
})();
