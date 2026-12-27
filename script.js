/**
 * Fusync Viewer - Landing Page Script
 * ------------------------------------
 * Configure the download URL below. This is the single place to update
 * the installer link used by all "Download" buttons on the page.
 */
const DOWNLOAD_URL = "https://github.com/tanvirfuinfotech-ui/Fusync-Viewer/releases/latest/download/FusyncViewer.exe";

document.addEventListener("DOMContentLoaded", () => {
  // ---- Download links ----
  const downloadLinks = document.querySelectorAll(".js-download, [data-download='true']");
  downloadLinks.forEach((link) => {
    link.setAttribute("href", DOWNLOAD_URL);
    // For a direct file download, keep it in the same tab.
    // Use rel for safety if the URL is ever changed to an external page.
    link.setAttribute("rel", "noopener");
  });

  // ---- Mobile navigation ----
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("main-nav");

  function openNav() {
    if (!toggle || !nav) return;
    toggle.classList.add("is-open");
    nav.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    document.body.classList.add("nav-open");
  }

  function closeNav() {
    if (!toggle || !nav) return;
    toggle.classList.remove("is-open");
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("nav-open");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.contains("is-open");
      if (isOpen) {
        closeNav();
      } else {
        openNav();
      }
    });

    // Close the menu when a nav link is clicked
    nav.querySelectorAll("a[href^='#']").forEach((link) => {
      link.addEventListener("click", () => {
        closeNav();
      });
    });

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        toggle.focus();
      }
    });

    // Reset nav state when resizing to desktop
    let resizeTimer;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (window.innerWidth > 900) {
          closeNav();
        }
      }, 100);
    });
  }

  // ---- Header shadow on scroll ----
  const header = document.getElementById("site-header");
  function handleScroll() {
    if (!header) return;
    if (window.scrollY > 10) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // ---- Contact form (demo handler) ----
  const form = document.getElementById("contact-form");
  const formNote = document.getElementById("form-note");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("#name");
      const email = form.querySelector("#email");
      const message = form.querySelector("#message");

      // Basic validation
      const values = {
        name: name ? name.value.trim() : "",
        email: email ? email.value.trim() : "",
        message: message ? message.value.trim() : "",
      };

      if (!values.name || !values.email || !values.message) {
        showFormNote("Please fill in all fields.", "error");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        showFormNote("Please enter a valid email address.", "error");
        if (email) email.focus();
        return;
      }

      // Build a mailto link as a no-backend fallback
      const subject = encodeURIComponent("Fusync Viewer - Website inquiry");
      const body = encodeURIComponent(
        "Name: " + values.name + "\n" +
        "Email: " + values.email + "\n\n" +
        "Message:\n" + values.message
      );
      const mailto = "mailto:support@fusyncviewer.com?subject=" + subject + "&body=" + body;

      showFormNote("Opening your email app to send the message...", "success");
      window.location.href = mailto;
      form.reset();
    });
  }

  function showFormNote(message, type) {
    if (!formNote) return;
    formNote.textContent = message;
    formNote.className = "form-note " + (type === "error" ? "form-note-error" : "form-note-success");
  }

  // ---- Footer year ----
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
