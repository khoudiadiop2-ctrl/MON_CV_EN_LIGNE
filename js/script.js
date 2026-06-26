/* 
     Script principal : thème, menu, scroll,
   animations, formulaire, mentions légales
 */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- 1. MODE SOMBRE / CLAIR (localStorage) ---------- */
  const themeBtn = document.getElementById("theme-toggle");
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
      themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
      root.removeAttribute("data-theme");
      themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
  }

  const savedTheme = localStorage.getItem("cv-theme") || "light";
  applyTheme(savedTheme);

  themeBtn.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("cv-theme", next);
  });

  /* ---------- 2. MENU HAMBURGER (mobile) ---------- */
  const hamburger = document.getElementById("hamburger");
  const sidebar = document.getElementById("sidebar");

  function toggleSidebar() {
    sidebar.classList.toggle("open");
    hamburger.classList.toggle("active");
  }

  hamburger.addEventListener("click", toggleSidebar);
  hamburger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleSidebar();
    }
  });

  // Ferme la sidebar mobile après un clic sur un lien de nav
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      sidebar.classList.remove("open");
    });
  });

  /* ---------- 3. SMOOTH SCROLL (liens d'ancrage) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  /* ---------- 4. ANIMATIONS AU SCROLL (IntersectionObserver) ---------- */

  // 4a. Apparition en fondu des sections
  const sections = document.querySelectorAll(".fade-section");
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          sectionObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  sections.forEach((section) => sectionObserver.observe(section));

  // 4b. Animation des barres de compétences / langues
  const bars = document.querySelectorAll(".bar-fill");
  const barObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const level = bar.getAttribute("data-level") || "0";
          bar.style.width = level + "%";
          barObserver.unobserve(bar);
        }
      });
    },
    { threshold: 0.3 }
  );
  bars.forEach((bar) => barObserver.observe(bar));

  /* ---------- 5. BOUTON RETOUR EN HAUT ---------- */
  const backToTop = document.getElementById("back-to-top");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- 6. FORMULAIRE DE CONTACT (validation) ---------- */
  const form = document.getElementById("contact-form");
  const errorMsg = document.getElementById("form-error");
  const successMsg = document.getElementById("form-success");

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    errorMsg.classList.remove("show");
    successMsg.classList.remove("show");

    if (!name || !email || !message) {
      errorMsg.textContent = "Merci de remplir tous les champs avant d'envoyer.";
      errorMsg.classList.add("show");
      return;
    }

    if (!isValidEmail(email)) {
      errorMsg.textContent = "Le format de l'adresse email n'est pas valide.";
      errorMsg.classList.add("show");
      return;
    }

    // Validation réussie — simulation d'envoi (pas de backend ici)
    successMsg.classList.add("show");
    form.reset();

    setTimeout(() => {
      successMsg.classList.remove("show");
    }, 4000);
  });

  /* ---------- 7. MENTIONS LEGALES (dialog) ---------- */
  const lienMentions = document.getElementById("lien_mentions");
  const dialogMentions = document.getElementById("cadre-mentions");
  const boutonFermer = document.getElementById("bouton-fermer-mentions");

  lienMentions.addEventListener("click", (e) => {
    e.preventDefault();
    dialogMentions.showModal();
  });

  boutonFermer.addEventListener("click", () => {
    dialogMentions.close();
  });

  dialogMentions.addEventListener("click", (e) => {
    if (e.target === dialogMentions) {
      dialogMentions.close();
    }
  });
});