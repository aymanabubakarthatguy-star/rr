// Desired Services KC — shared behavior

document.addEventListener("DOMContentLoaded", function () {

  /* Mobile nav toggle */
  var toggle = document.querySelector(".nav-toggle");
  var mobileNav = document.querySelector(".mobile-nav");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      mobileNav.classList.toggle("open");
      toggle.textContent = mobileNav.classList.contains("open") ? "✕" : "☰";
    });
    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mobileNav.classList.remove("open");
        toggle.textContent = "☰";
      });
    });
  }

  /* Paint the stripe dividers as they scroll into view */
  var stripes = document.querySelectorAll(".stripe-divider");
  if ("IntersectionObserver" in window && stripes.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("painted");
        }
      });
    }, { threshold: 0.3 });
    stripes.forEach(function (s) { io.observe(s); });
  } else {
    stripes.forEach(function (s) { s.classList.add("painted"); });
  }

  /* Hero stripe paint-on-load */
  var hero = document.querySelector(".hero-stripe.painted-on-load");
  if (hero) {
    requestAnimationFrame(function () {
      setTimeout(function () { hero.classList.add("painted"); }, 200);
    });
  }

  /* Contact form: client-side honeypot + friendly success state (Netlify handles real submit) */
  var form = document.querySelector("#quote-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      var honeypot = form.querySelector('input[name="bot-field"]');
      if (honeypot && honeypot.value) {
        // Bot filled the hidden field — silently block submission.
        e.preventDefault();
        return;
      }
      // Let Netlify handle the actual POST + redirect for real users.
      // If JS is fetch-submitting instead of a full page nav, uncomment below:
      // e.preventDefault();
      // fetch(form.action || "/", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/x-www-form-urlencoded" },
      //   body: new URLSearchParams(new FormData(form)).toString()
      // }).then(function () {
      //   form.style.display = "none";
      //   document.querySelector(".form-success").classList.add("show");
      // });
    });
  }

  /* Active nav link highlight */
  var path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a, .mobile-nav a").forEach(function (a) {
    if (a.getAttribute("href") === path) a.classList.add("active");
  });
});
