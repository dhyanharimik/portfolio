// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navItems.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Light and dark theme toggle. The dark theme is the default.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.textContent = document.body.classList.contains("light") ? "☾" : "☼";
});

// Typing animation in the hero section
const typingText = document.getElementById("typingText");
const roles = ["BCA student", "future game developer", "curious learner", "creative builder"];
let roleIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];
  typingText.textContent = currentRole.substring(0, letterIndex);

  if (!deleting && letterIndex < currentRole.length) {
    letterIndex++;
    setTimeout(typeRole, 85);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typeRole, 45);
  } else {
    deleting = !deleting;
    if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, deleting ? 1100 : 250);
  }
}
typeRole();

// Reveal sections when they enter the screen
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

// Highlight the navigation link for the section currently in view
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => sectionObserver.observe(section));

// Reading progress and back-to-top button
const progressBar = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
  progressBar.style.width = `${progress}%`;
  backToTop.classList.toggle("visible", window.scrollY > 500);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Contact form validation. No message is sent because there is no backend.
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !subject || !message) {
    formNote.textContent = "Please fill in all four fields.";
    formNote.style.color = "#ff9b75";
  } else if (!emailPattern.test(email)) {
    formNote.textContent = "Please enter a valid email address.";
    formNote.style.color = "#ff9b75";
  } else {
    formNote.textContent = "Looks good! This demo does not send messages. Connect a backend to receive submissions.";
    formNote.style.color = "#7ed6a5";
    contactForm.reset();
  }
});

// Automatically show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Certificate placeholders: show a helpful reminder until real certificate links are added.
document.querySelectorAll(".cert-view").forEach(button => {
  button.addEventListener("click", () => {
    const note = button.dataset.message;
    const formNote = document.getElementById("formNote");
    if (formNote) formNote.textContent = note;
    else alert(note);
  });
});
