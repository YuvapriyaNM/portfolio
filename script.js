// Smooth scroll for anchors
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", function (e) {
    const hash = this.getAttribute("href");
    if (hash.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(hash);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      // close mobile menu if open
      closeMobileMenu();
    }
  });
});

// set year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu toggle
const hamb = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".mobile-menu");
hamb &&
  hamb.addEventListener("click", () => {
    const expanded = hamb.getAttribute("aria-expanded") === "true";
    hamb.setAttribute("aria-expanded", String(!expanded));
    if (!expanded) {
      mobileMenu.style.display = "flex";
      mobileMenu.setAttribute("aria-hidden", "false");
    } else {
      mobileMenu.style.display = "none";
      mobileMenu.setAttribute("aria-hidden", "true");
    }
  });
function closeMobileMenu() {
  if (mobileMenu && mobileMenu.style.display === "flex") {
    mobileMenu.style.display = "none";
    mobileMenu.setAttribute("aria-hidden", "true");
    if (hamb) hamb.setAttribute("aria-expanded", "false");
  }
}

// Contact form: fallback + status
const contactForm = document.getElementById("contactForm");
const statusP = document.getElementById("formStatus");
const mailtoBtn = document.getElementById("mailtoFallback");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    // Show a quick message that submission is in progress.
    statusP.textContent = "Sending...";
    // Let the browser submit the form (to FormSubmit.co action).
    // After submit redirect happens by FormSubmit, so no need for JS fetch here.
    // If you want AJAX submission, replace with fetch() to the action endpoint.
  });
}

// Mailto fallback: open email client with prefilled subject/body
if (mailtoBtn) {
  mailtoBtn.addEventListener("click", () => {
    const name = contactForm.querySelector('input[name="name"]').value || "";
    const email = contactForm.querySelector('input[name="email"]').value || "";
    const msg =
      contactForm.querySelector('textarea[name="message"]').value || "";
    const subject = encodeURIComponent(`Contact from portfolio: ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
    window.location.href = `mailto:yuvapriyanm2005@gmail.com?subject=${subject}&body=${body}`;
  });
}

// Simple reveal on scroll for sections
const revealEls = document.querySelectorAll(".section, .hero-inner, .card");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach((el) => io.observe(el));
