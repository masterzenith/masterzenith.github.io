// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

// Contact form handling
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const gotcha = document.getElementById("_gotcha")?.value || "";

    if (gotcha) {
      showStatus("Spam detected. Submission blocked.", "error");
      return;
    }

    if (!name || !email || !message) {
      showStatus("Please fill out all fields.", "error");
      return;
    }

    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      showStatus("Please enter a valid email address.", "error");
      return;
    }

    try {
      const response = await fetch("https://formspree.io/f/xjkezddy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (response.ok) {
        showStatus("🎉 Thank you! Your message has been sent.", "success");
        form.reset();
      } else {
        showStatus("Oops! Something went wrong. Please try again.", "error");
      }
    } catch (err) {
      showStatus("Network error. Please check your connection.", "error");
    }
  });
}

function showStatus(message, type) {
  status.textContent = message;
  status.className = type;
  status.style.display = "block";
}

// Fade-in animation for about photo & text
document.addEventListener("DOMContentLoaded", () => {
  const photo = document.querySelector(".about-photo img");
  const text = document.querySelector(".about-text");
  if (photo) { setTimeout(() => { photo.classList.add("show"); }, 300); }
  if (text) { setTimeout(() => { text.style.opacity = "1"; }, 500); }

  // Scroll fade-in for project cards
  const cards = document.querySelectorAll(".project-card");
  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    cards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < windowHeight - 50) { card.classList.add("visible"); }
    });
  };
  revealOnScroll();
  window.addEventListener("scroll", revealOnScroll);
});
