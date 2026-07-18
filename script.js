/*
  ============================================
  PORTFOLIO WEBSITE SCRIPTS
  ============================================
  Handles:
  - Dynamic content rendering from CONFIG
  - Navigation behavior
  - Scroll animations
  - Mobile menu
  ============================================
*/

// Wait for the page to fully load before running
document.addEventListener('DOMContentLoaded', () => {
  // ----------------------------------------
  // 1. POPULATE ALL CONTENT FROM CONFIG
  // ----------------------------------------

  // Set the page title
  document.title = `${CONFIG.name} | Portfolio`;

  // -- Navigation Logo --
  document.getElementById('nav-logo').textContent = CONFIG.name;

  // -- Hero Section --
  document.getElementById('hero-name').textContent = CONFIG.name;
  document.getElementById('hero-title').textContent = CONFIG.professionalTitle;
  document.getElementById('hero-intro').textContent = CONFIG.introduction;
  document.getElementById('profile-img').src = CONFIG.profileImage;
  document.getElementById('profile-img').alt = `${CONFIG.name} - Profile Photo`;
  document.getElementById('resume-btn').href = CONFIG.resumePath;

  // -- Hero Social Links --
  document.getElementById('github-icon').href = CONFIG.github;
  document.getElementById('linkedin-icon').href = CONFIG.linkedin;
  document.getElementById('email-icon').href = `mailto:${CONFIG.email}`;

  // -- About Section --
  document.getElementById('about-college').textContent = CONFIG.college;
  document.getElementById('about-degree').textContent = CONFIG.degree;
  document.getElementById('about-duration').textContent = `${CONFIG.startYear} – ${CONFIG.graduationYear}`;
  document.getElementById('about-year').textContent = CONFIG.currentYear;
  document.getElementById('about-text').textContent = CONFIG.aboutSummary;

  // -- Skills Section (Dynamic) --
  const skillsGrid = document.getElementById('skills-grid');
  Object.entries(CONFIG.skills).forEach(([category, skills]) => {
    const card = document.createElement('div');
    card.className = 'skill-card fade-in';

    // Build the skill items HTML
    const skillsHTML = skills
      .map((skill) => {
        // Check if this skill is marked as "Learning" (ends with "(Learning)")
        const isLearning = skill.includes('(Learning)');
        const cleanSkill = skill.replace(' (Learning)', '');
        const learningClass = isLearning ? ' is-learning' : '';
        return `<li class="skill-item${learningClass}">${cleanSkill}</li>`;
      })
      .join('');

    card.innerHTML = `
      <h3 class="skill-card-title">${category}</h3>
      <ul class="skill-list">${skillsHTML}</ul>
    `;

    skillsGrid.appendChild(card);
  });

  // -- Projects Section (Dynamic) --
  const projectsGrid = document.getElementById('projects-grid');

  // Render each project from CONFIG
  CONFIG.projects.forEach((project) => {
    const card = document.createElement('div');
    card.className = 'project-card fade-in';

    const techHTML = project.technologies
      .map((tech) => `<span>${tech}</span>`)
      .join('');

    card.innerHTML = `
      <h3 class="project-card-title">${project.title}</h3>
      <p class="project-card-desc">${project.description}</p>
      <div class="project-tech">${techHTML}</div>
      <a href="${project.github}" class="btn btn-secondary" target="_blank">View on GitHub</a>
    `;

    projectsGrid.appendChild(card);
  });

  // Add a "Coming Soon" placeholder card
  const comingSoonCard = document.createElement('div');
  comingSoonCard.className = 'project-card coming-soon fade-in';
  comingSoonCard.innerHTML = `
    <div class="coming-soon-text">
      <span>🚀</span>
      More exciting projects coming soon...
    </div>
  `;
  projectsGrid.appendChild(comingSoonCard);

  // -- Certificates Section (Dynamic) --
  const certificatesGrid = document.getElementById('certificates-grid');

  CONFIG.certificates.forEach((cert) => {
    const card = document.createElement('div');
    card.className = 'certificate-card fade-in';
    card.innerHTML = `
      <h3 class="certificate-title">${cert.title}</h3>
      <p class="certificate-issuer">${cert.issuer}</p>
      <p class="certificate-org">${cert.organization}</p>
    `;
    certificatesGrid.appendChild(card);
  });

  // -- Languages Section (Dynamic) --
  const languagesGrid = document.getElementById('languages-grid');

  // Language icons (emoji flags or symbols)
  const languageIcons = {
    English: '🌐',
    Tamil: '🗣️'
  };

  CONFIG.languages.forEach((lang) => {
    const card = document.createElement('div');
    card.className = 'language-card fade-in';
    const icon = languageIcons[lang] || '💬';
    card.innerHTML = `
      <div class="language-icon">${icon}</div>
      <p class="language-name">${lang}</p>
    `;
    languagesGrid.appendChild(card);
  });

  // -- Contact Section (Dynamic) --
  const contactGrid = document.getElementById('contact-grid');

  const contactItems = [
    {
      label: 'Email',
      value: CONFIG.email,
      href: `mailto:${CONFIG.email}`,
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>`
    },
    {
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      href: CONFIG.linkedin,
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`
    },
    {
      label: 'GitHub',
      value: 'View GitHub Profile',
      href: CONFIG.github,
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>`
    },
    {
      label: 'Location',
      value: CONFIG.location,
      href: null,
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/></svg>`
    }
  ];

  contactItems.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'contact-card fade-in';

    const content = item.href
      ? `<a href="${item.href}" target="${item.href.startsWith('mailto:') ? '_self' : '_blank'}">
           <div class="contact-icon">${item.icon}</div>
           <p class="contact-label">${item.label}</p>
           <p class="contact-value">${item.value}</p>
         </a>`
      : `<div class="contact-icon">${item.icon}</div>
         <p class="contact-label">${item.label}</p>
         <p class="contact-value">${item.value}</p>`;

    card.innerHTML = content;
    contactGrid.appendChild(card);
  });

  // -- Footer --
  document.getElementById('footer-text').innerHTML =
    `&copy; ${new Date().getFullYear()} Designed &amp; Developed by <a href="${CONFIG.linkedin}" target="_blank">${CONFIG.name}</a>`;


  // ----------------------------------------
  // 2. NAVIGATION - Scroll Effect
  // ----------------------------------------
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ----------------------------------------
  // 3. MOBILE MENU TOGGLE
  // ----------------------------------------
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
  });

  // Close mobile menu when a link is clicked
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('open');
    });
  });

  // ----------------------------------------
  // 4. ACTIVE NAV LINK ON SCROLL
  // ----------------------------------------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveLink() {
    const scrollPosition = window.scrollY + 120;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink);

  // ----------------------------------------
  // 5. FADE-IN ANIMATIONS ON SCROLL
  // ----------------------------------------
  const fadeElements = document.querySelectorAll('.fade-in');

  const fadeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }
  );

  fadeElements.forEach((el) => fadeObserver.observe(el));

  // ----------------------------------------
  // 6. BACK TO TOP BUTTON
  // ----------------------------------------
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ----------------------------------------
  // 7. STAGGER ANIMATION DELAY FOR CARDS
  // ----------------------------------------
  // Adds a small delay to each card so they animate in sequence
  const animateGrids = (selector) => {
    const grids = document.querySelectorAll(selector);
    grids.forEach((grid) => {
      const cards = grid.querySelectorAll('.fade-in');
      cards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
      });
    });
  };

  animateGrids('.skills-grid');
  animateGrids('.projects-grid');
  animateGrids('.certificates-grid');
  animateGrids('.contact-grid');
});