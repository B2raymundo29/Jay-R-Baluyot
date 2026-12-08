(function () {
  "use strict";

  const root = document.documentElement;
  const navbar = document.getElementById("navbar");
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const backToTop = document.getElementById("backToTop");
  const yearEl = document.getElementById("year");
  const toast = document.getElementById("toast");

  /* Theme */
  const THEME_KEY = "jb-portfolio-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#0B1A26" : "#EAF7FF");
    }
  }

  function initTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(stored || (prefersDark ? "dark" : "light"));
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  initTheme();

  /* Mobile menu */
  function closeMenu() {
    if (!navMenu) return;
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  /* Navbar shadow on scroll + back to top visibility */
  function onScroll() {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle("scrolled", y > 10);
    if (backToTop) backToTop.classList.toggle("show", y > 500);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Reveal on scroll */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  /* Active nav link based on section in view */
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  if ("IntersectionObserver" in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle("active", link.getAttribute("href") === "#" + id);
            });
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (section) {
      spyObserver.observe(section);
    });
  }

  /* Page morph transition on nav clicks */
  const pageTransition = document.getElementById("pageTransition");
  if (pageTransition) {
    navLinks.forEach(function (link) {
      link.addEventListener("click", function (event) {
        const href = link.getAttribute("href");
        if (!href || !href.startsWith("#")) return;
        const target = document.querySelector(href);
        if (!target) return;

        event.preventDefault();
        closeMenu();

        pageTransition.classList.add("is-open");

        setTimeout(function () {
          window.scrollTo({ top: target.offsetTop, behavior: "smooth" });
          pageTransition.classList.remove("is-open");

          const revealEls = document.querySelectorAll(".reveal");
          revealEls.forEach(function (el) {
            el.classList.remove("visible");
          });
          if ("IntersectionObserver" in window) {
            const reObserver = new IntersectionObserver(
              function (entries) {
                entries.forEach(function (entry) {
                  if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    reObserver.unobserve(entry.target);
                  }
                });
              },
              { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
            );
            revealEls.forEach(function (el) {
              reObserver.observe(el);
            });
          } else {
            revealEls.forEach(function (el) {
              el.classList.add("visible");
            });
          }
        }, 600);
      });
    });
  }

  /* Footer year */
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Toast helper */
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 3200);
  }

  /* Music player + dancing profile */
  const musicPlayer = document.getElementById("musicPlayer");
  const musicToggle = document.getElementById("musicToggle");
  const bgMusic = document.getElementById("bgMusic");
  const profileWrap = document.querySelector(".profile-wrap");

  if (musicPlayer && musicToggle && bgMusic) {
    function setPlaying(playing) {
      musicPlayer.classList.toggle("is-playing", playing);
      musicToggle.setAttribute("aria-pressed", String(playing));
      musicToggle.setAttribute("aria-label", playing ? "Pause music" : "Play music");
      if (profileWrap) profileWrap.classList.toggle("is-dancing", playing);
    }

    musicToggle.addEventListener("click", function () {
      if (bgMusic.paused) {
        const attempt = bgMusic.play();
        if (attempt && typeof attempt.catch === "function") {
          attempt.catch(function () {
            showToast("Music could not be played. Please try again.");
          });
        }
      } else {
        bgMusic.pause();
      }
    });

    bgMusic.addEventListener("play", function () {
      setPlaying(true);
    });
    bgMusic.addEventListener("pause", function () {
      setPlaying(false);
    });
    bgMusic.addEventListener("ended", function () {
      setPlaying(false);
    });
  }

  /* Project placeholder buttons */
  document.querySelectorAll(".project-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const name = btn.getAttribute("data-project") || "This project";
      showToast(name + " details are still being added. Check back soon.");
    });
  });

  const HEART_COLORS = ["#87CEEB", "#38BDF8", "#BAE6FD", "#0EA5E9"];
  const HEART_TARGETS = "a, button, .card, .badge, .hobby-card, .social-link, .nav-link, .contact-item, .project-card, .achievement-card, .skill-card";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let lastHeartTime = 0;

  function spawnHeart(x, y) {
    const heart = document.createElement("span");
    const color = HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];
    heart.className = "heart";
    heart.style.left = x + "px";
    heart.style.top = y + "px";
    heart.style.setProperty("--heart-color", color);
    heart.style.setProperty("--heart-size", (14 + Math.random() * 12).toFixed(0) + "px");
    heart.style.setProperty("--heart-dx", (Math.random() * 80 - 40).toFixed(0) + "px");
    heart.style.setProperty("--heart-rise", (90 + Math.random() * 70).toFixed(0) + "px");
    heart.style.setProperty("--heart-rot", (Math.random() * 60 - 30).toFixed(0) + "deg");
    heart.style.setProperty("--heart-scale", (0.9 + Math.random() * 0.5).toFixed(2));
    heart.style.setProperty("--heart-duration", (0.9 + Math.random() * 0.5).toFixed(2) + "s");
    heart.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-heart"/></svg>';
    document.body.appendChild(heart);
    heart.addEventListener("animationend", function () {
      heart.remove();
    });
  }

  document.addEventListener("click", function (event) {
    if (reduceMotion.matches) return;
    const target = event.target.closest(HEART_TARGETS);
    if (!target) return;
    const now = Date.now();
    if (now - lastHeartTime < 60) return;
    lastHeartTime = now;
    let x = event.clientX;
    let y = event.clientY;
    if (!x && !y) {
      const rect = target.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }
    spawnHeart(x, y);
  });

  /* Contact form */
  const form = document.getElementById("contactForm");
  if (form) {
    const status = document.getElementById("formStatus");
    const fields = {
      name: form.querySelector("#name"),
      email: form.querySelector("#email"),
      subject: form.querySelector("#subject"),
      message: form.querySelector("#message"),
    };
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setError(field, message) {
      const wrapper = field.closest(".form-field");
      const errorEl = wrapper.querySelector(".field-error");
      wrapper.classList.toggle("invalid", Boolean(message));
      if (errorEl) errorEl.textContent = message || "";
    }

    function validateField(field) {
      const value = field.value.trim();
      let message = "";

      if (!value) {
        message = "This field is required.";
      } else if (field.id === "name" && value.length < 2) {
        message = "Please enter your full name.";
      } else if (field.id === "email" && !emailPattern.test(value)) {
        message = "Please enter a valid email address.";
      } else if (field.id === "subject" && value.length < 3) {
        message = "Subject should be at least 3 characters.";
      } else if (field.id === "message" && value.length < 10) {
        message = "Message should be at least 10 characters.";
      }

      setError(field, message);
      return message === "";
    }

    Object.values(fields).forEach(function (field) {
      field.addEventListener("blur", function () {
        validateField(field);
      });
      field.addEventListener("input", function () {
        if (field.closest(".form-field").classList.contains("invalid")) {
          validateField(field);
        }
      });
    });

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      const results = Object.values(fields).map(validateField);
      const allValid = results.every(Boolean);

      if (!allValid) {
        if (status) {
          status.className = "form-status error";
          status.textContent = "Please fix the highlighted fields before submitting.";
        }
        const firstInvalid = form.querySelector(".form-field.invalid input, .form-field.invalid textarea");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const formData = new FormData(form);
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.textContent;

      try {
        if (status) {
          status.className = "form-status";
          status.textContent = "Sending your message...";
        }
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";

        const response = await fetch(form.action, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });

        if (response.ok) {
          if (status) {
            status.className = "form-status success";
            status.textContent = "Thank you, " + fields.name.value.trim() + "! Your message has been sent.";
          }
          showToast("Message sent successfully.");
          form.reset();
          Object.values(fields).forEach(function (field) {
            setError(field, "");
          });
        } else {
          if (status) {
            status.className = "form-status error";
            status.textContent = "Oops! Something went wrong. Please try again.";
          }
          showToast("Failed to send message. Please try again.");
        }
      } catch (error) {
        if (status) {
          status.className = "form-status error";
          status.textContent = "Network error. Please check your connection and try again.";
        }
        showToast("Network error. Please try again.");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    });
  }
})();
