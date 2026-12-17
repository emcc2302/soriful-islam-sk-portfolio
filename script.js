document.addEventListener("DOMContentLoaded", () => {
  const switchInput = document.getElementById("switch");
  const body = document.body;

  // Set default mode to dark
  body.classList.add("dark-mode");

  switchInput.addEventListener("change", () => {
    if (switchInput.checked) {
      // Light Mode
      body.classList.remove("dark-mode");
      body.classList.add("light-mode");
    } else {
      // Dark Mode
      body.classList.remove("light-mode");
      body.classList.add("dark-mode");
    }
  });
});

//for see more button & project reveal animations

document.addEventListener("DOMContentLoaded", () => {
  const seeMoreBtn = document.querySelector(".see-more-btn");
  const projectContainer = document.querySelector(".project");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const extraProjects = [
    {
      index: "07",
      title: "Currency Converter",
      description: "Real-time currency exchange calculator with live REST API rates and dynamic country flag selection.",
      tech: ["HTML", "CSS", "JavaScript", "REST API"],
      github: "https://github.com/emcc2302/currency_converter",
      live: "https://emcc2302.github.io/currency_converter/",
      img: "assets/project/project-cur.webp",
    },
    {
      index: "08",
      title: "Secret Message Encoder",
      description: "Client-side cipher tool for encoding and decoding private text messages with instant copy support.",
      tech: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/emcc2302/secret_message_encoder",
      live: "https://emcc2302.github.io/secret_message_encoder/",
      img: "assets/project/project-five.webp",
    },
    {
      index: "09",
      title: "Health Tracker",
      description: "Daily wellness and activity tracking web app with clean metric summaries and responsive layout.",
      tech: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/emcc2302/health-tracker",
      live: "https://emcc2302.github.io/health-tracker/",
      img: "assets/project/project-nine.webp",
    },
    {
      index: "10",
      title: "Weather Forecast App",
      description: "Live city weather lookup displaying temperature, humidity, and atmospheric conditions via REST API.",
      tech: ["HTML", "CSS", "JavaScript", "REST API"],
      github: "https://github.com/emcc2302/weather-information",
      live: "https://emcc2302.github.io/weather-information/",
      img: "assets/project/project-eleven.webp",
    },
    {
      index: "11",
      title: "BMI Calculator",
      description: "Interactive Body Mass Index calculator with instant category feedback and clean form validation.",
      tech: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/emcc2302/BMI-Calculation",
      live: "https://emcc2302.github.io/BMI-Calculation/",
      img: "assets/project/project-four.webp",
    },
    {
      index: "12",
      title: "Tic-Tac-Toe",
      description: "Classic two-player strategy game with win-line detection, score tracking, and instant reset.",
      tech: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/emcc2302/TIC-TAC-TOE-GAME-JS",
      live: "https://emcc2302.github.io/TIC-TAC-TOE-GAME-JS/",
      img: "assets/project/project-six.webp",
    },
    {
      index: "13",
      title: "E-Commerce Storefront",
      description: "Responsive multi-section online storefront layout with product showcases and modern grid styling.",
      tech: ["HTML", "CSS"],
      github: "https://github.com/emcc2302/Ecommerce",
      live: "https://sorifulislamsk-ecommerce.netlify.app/",
      img: "assets/project/project-three.webp",
    },
    {
      index: "14",
      title: "Banglar Shasya Bima",
      description: "Informational crop insurance portal interface designed for clear regional agricultural scheme access.",
      tech: ["HTML", "CSS"],
      github: "https://github.com/emcc2302/banglar-shasya-bima",
      live: "https://emcc2302.github.io/banglar-shasya-bima/",
      img: "assets/project/project-eight.webp",
    },
    {
      index: "15",
      title: "Sidcup Family Golf Clone",
      description: "Animated landing page recreation featuring smooth scroll choreography and interactive GSAP transitions.",
      tech: ["HTML", "CSS", "JavaScript", "GSAP"],
      github: "https://github.com/emcc2302/sidcup_family_golf_clone",
      live: "https://emcc2302.github.io/sidcup_family_golf_clone/",
      img: "assets/project/project-two.webp",
    },
    {
      index: "16",
      title: "Simple Calculator",
      description: "Lightweight arithmetic calculator with responsive keypad layout and real-time expression evaluation.",
      tech: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/emcc2302/simple-calculator",
      live: "https://emcc2302.github.io/simple-calculator/",
      img: "assets/project/project-twelve.webp",
    },
    {
      index: "17",
      title: "Amazon UI Clone",
      description: "Desktop-first e-commerce homepage layout replicating navigation, hero banners, and category grids.",
      tech: ["HTML", "CSS"],
      github: "https://github.com/emcc2302/Amazon-Clone",
      live: "#",
      img: "assets/project/project-seven.webp",
    },
  ];

  let revealObserver = null;

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            entry.target.classList.remove("reveal-pending");
            entry.target.addEventListener(
              "transitionend",
              () => {
                entry.target.style.transitionDelay = "";
              },
              { once: true }
            );
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
  }

  function observeCard(card, staggerIndex) {
    if (!revealObserver) return;
    card.classList.add("reveal-pending");
    card.style.transitionDelay = `${(staggerIndex % 3) * 80}ms`;
    revealObserver.observe(card);
  }

  document.querySelectorAll(".project-card, .reveal-item").forEach((el, idx) => {
    observeCard(el, idx);
  });

  let currentIndex = 0;
  const projectsPerClick = 3;

  function loadNextProjects() {
    const nextProjects = extraProjects.slice(
      currentIndex,
      currentIndex + projectsPerClick
    );

    nextProjects.forEach((proj, idx) => {
      const card = document.createElement("div");
      card.className = "card project-card";

      const liveLinkHtml =
        proj.live && proj.live !== "#"
          ? `<a href="${proj.live}" target="_blank" rel="noopener noreferrer" class="live-link" aria-label="${proj.title} Live Demo" title="Live Demo">
               <span>Live</span><i class="fas fa-external-link-alt"></i>
             </a>`
          : "";

      const tagsHtml = proj.tech.map((t) => `<span>${t}</span>`).join("");

      card.innerHTML = `
        <div class="project-media">
          <img src="${proj.img}" alt="${proj.title} preview" loading="lazy" />
          <span class="project-index">${proj.index}</span>
        </div>
        <div class="project-body">
          <div class="project-header">
            <h3>${proj.title}</h3>
            <div class="project-actions">
              <a href="${proj.github}" target="_blank" rel="noopener noreferrer" aria-label="${proj.title} GitHub" title="Source Code">
                <i class="fab fa-github"></i>
              </a>
              ${liveLinkHtml}
            </div>
          </div>
          <p class="project-desc">${proj.description}</p>
          <div class="project-tags">${tagsHtml}</div>
        </div>
      `;

      projectContainer.appendChild(card);
      observeCard(card, idx);
    });

    currentIndex += projectsPerClick;

    if (currentIndex >= extraProjects.length) {
      seeMoreBtn.innerHTML = 'All Projects Loaded <i class="fas fa-check"></i>';
      seeMoreBtn.disabled = true;
    }
  }

  if (seeMoreBtn) {
    seeMoreBtn.addEventListener("click", (e) => {
      e.preventDefault();
      loadNextProjects();
    });
  }
});

// contact.js
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");

  function showPopup(message, type) {
    const popup = document.getElementById("popup");
    const popupContent = document.getElementById("popup-content");

    popupContent.textContent = message;
    popup.className = `popup show ${type}`;

    setTimeout(() => {
      popup.className = "popup";
    }, 3000);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData(form);

    fetch(form.action, {
      method: "POST",
      body: data,
    })
      .then(() => {
        form.reset();
        showPopup("Message sent successfully!", "success");
      })
      .catch(() => {
        showPopup("Message failed to send.", "error");
      });
  });
});

// document.addEventListener("DOMContentLoaded", () => {
//   const hamburger = document.getElementById("hamburger");
//   const navMenu = document.querySelector(".header-content");

//   hamburger.addEventListener("click", () => {
//     hamburger.classList.toggle("active");
//     navMenu.classList.toggle("active");
//   });
// });

document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.querySelector(".header-content");
  const navLinks = document.querySelectorAll(".header-content a");

  // Toggle menu on hamburger click
  hamburger.addEventListener("click", () => {
    const isOpen = hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu when any nav link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  const dateEl = document.getElementById("datee");
  if (dateEl) {
    dateEl.textContent = String(new Date().getFullYear());
  }

  // Sticky floating pill navbar on scroll
  const navbar = document.querySelector("header nav");
  if (navbar) {
    const updateNavbarState = () => {
      navbar.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    updateNavbarState();
    window.addEventListener("scroll", updateNavbarState, { passive: true });
  }

  // Hero role text rotator
  const roleItems = document.querySelectorAll(".role-rotator .role-item");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (roleItems.length > 1 && !reducedMotion) {
    let activeRole = 0;
    setInterval(() => {
      const current = roleItems[activeRole];
      activeRole = (activeRole + 1) % roleItems.length;
      const next = roleItems[activeRole];

      current.classList.remove("is-active");
      current.classList.add("is-exit");
      next.classList.remove("is-exit");
      next.classList.add("is-active");

      setTimeout(() => {
        current.classList.remove("is-exit");
      }, 600);
    }, 3000);
  }

  // Hero portrait subtle 3D tilt (desktop pointer only)
  const heroTilt = document.getElementById("heroTilt");
  const tiltFrame = heroTilt ? heroTilt.querySelector(".profile-frame") : null;
  if (heroTilt && tiltFrame && !reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    let rafId = null;
    heroTilt.addEventListener("mousemove", (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = heroTilt.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        tiltFrame.style.transform = `rotateY(${(x * 14).toFixed(2)}deg) rotateX(${(-y * 14).toFixed(2)}deg)`;
      });
    });

    heroTilt.addEventListener("mouseleave", () => {
      if (rafId) cancelAnimationFrame(rafId);
      tiltFrame.style.transform = "";
    });
  }
});

// for footer email

document
  .getElementById("smartEmailLink")
  .addEventListener("click", function (e) {
    e.preventDefault();

    // Simple device check
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    if (isMobile) {
      // Open default mail app on mobile
      window.location.href = "mailto:sorifulislamsk1@gmail.com";
    } else {
      // Open Gmail compose in browser on desktop
      window.open(
        "https://mail.google.com/mail/?view=cm&to=sorifulislamsk1@gmail.com",
        "_blank"
      );
    }
  });
