/* ==========================================================================
   Khushi Pathak - Personal Portfolio Script
   Plain vanilla JavaScript (no libraries or build tools)
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Certificate Data (27 total)
     Internship certificates live only in the Experience section.
     ------------------------------------------------------------------------ */
  const CERTIFICATES = [
    // Category: Cybersecurity (3)
    {
      title: 'Certified Ethical Hacker (CEH)',
      issuer: 'EC-Council',
      year: '2026',
      note: '',
      category: 'cyber',
      group: '',
      file: 'assets/certificates/ECC-CEH-Certificate.pdf'
    },
    {
      title: 'Certified Network Defender (CND)',
      issuer: 'EC-Council',
      year: '2025',
      note: '',
      category: 'cyber',
      group: '',
      file: 'assets/certificates/ECC-CND-ANSI-Certificate.pdf'
    },
    {
      title: 'Threat and Vulnerability Assessment for Enterprises',
      issuer: 'Infosys Springboard',
      year: '2026',
      note: '',
      category: 'cyber',
      group: '',
      file: 'assets/certificates/Threat_and_Vulnerability_Assessment_for_Enterprises.pdf'
    },

    // Category: Development (5)
    {
      title: 'Software Engineering',
      issuer: 'Infosys Springboard',
      year: '2025',
      note: '',
      category: 'dev',
      group: '',
      file: 'assets/certificates/Khushi_Pathak_Software_engineering_certificate.pdf'
    },
    {
      title: 'Programming Using C++',
      issuer: 'Infosys Springboard',
      year: '2025',
      note: '',
      category: 'dev',
      group: '',
      file: 'assets/certificates/Khushi_Pathak_C___certificate.pdf'
    },
    {
      title: 'Data Structures and Algorithms using Python, Part 1',
      issuer: 'Infosys Springboard',
      year: '2025',
      note: '',
      category: 'dev',
      group: '',
      file: 'assets/certificates/Khushi_Pathak_ADSA_Certificate.pdf'
    },
    {
      title: 'Introduction to Unix',
      issuer: 'Infosys Springboard',
      year: '2025',
      note: '',
      category: 'dev',
      group: '',
      file: 'assets/certificates/Khushi_Pathak_AOS_certificate.pdf'
    },
    {
      title: 'Cloud Computing (Microsoft Azure), 40-hour training',
      issuer: 'Shri Mahaveer College with Blockverse Infotech Solutions',
      year: '2023',
      note: '',
      category: 'dev',
      group: '',
      file: 'assets/certificates/Cloud_computing_certificate_.pdf'
    },

    // Category: AI (9) - all issued by Anthropic, year 2026 only
    {
      title: 'Claude with the Anthropic API',
      issuer: 'Anthropic',
      year: '2026',
      note: '',
      category: 'ai',
      group: '',
      file: 'assets/certificates/Building_with_the_Claude_API_-_Khushi_Pathak.pdf'
    },
    {
      title: 'Claude Platform 101',
      issuer: 'Anthropic',
      year: '2026',
      note: '',
      category: 'ai',
      group: '',
      file: 'assets/certificates/Claude_Plateform_101_certification_-_Khushi_Pathak.pdf'
    },
    {
      title: 'Claude Code 101',
      issuer: 'Anthropic',
      year: '2026',
      note: '',
      category: 'ai',
      group: '',
      file: 'assets/certificates/Claude_code_101_certificate_-_Khushi_Pathak.pdf'
    },
    {
      title: 'Claude Code in Action',
      issuer: 'Anthropic',
      year: '2026',
      note: '',
      category: 'ai',
      group: '',
      file: 'assets/certificates/Claude_Code_in_Action_Certificate_-_Khushi_Pathak.pdf'
    },
    {
      title: 'Claude with Amazon Bedrock',
      issuer: 'Anthropic',
      year: '2026',
      note: '',
      category: 'ai',
      group: '',
      file: 'assets/certificates/Claude_with_Amazon_Bedrock_-_Khushi_Pathak.pdf'
    },
    {
      title: 'Introduction to agent skills',
      issuer: 'Anthropic',
      year: '2026',
      note: '',
      category: 'ai',
      group: '',
      file: 'assets/certificates/Introduction_to_agent_skills_-_Khushi_Pathak.pdf'
    },
    {
      title: 'Introduction to Model Context Protocol',
      issuer: 'Anthropic',
      year: '2026',
      note: '',
      category: 'ai',
      group: '',
      file: 'assets/certificates/Introduction_to_Model_Context_Protocol_-_Khushi_Pathak.pdf'
    },
    {
      title: 'Model Context Protocol: Advanced Topics',
      issuer: 'Anthropic',
      year: '2026',
      note: '',
      category: 'ai',
      group: '',
      file: 'assets/certificates/Model_Context_Protocol_Advanced_Topics_-_Khushi_Pathak.pdf'
    },
    {
      title: 'Introduction to subagents',
      issuer: 'Anthropic',
      year: '2026',
      note: '',
      category: 'ai',
      group: '',
      file: 'assets/certificates/Introduction_to_subagents_-_Khushi_Pathak.pdf'
    },

    // Category: Others (10)
    // Group: Hackathons (2)
    {
      title: "JECRC HackQuest 8.0 (College-level Prelim Round of Smart India Hackathon '25)",
      issuer: 'JECRC University',
      year: '29–30 Sep 2025',
      note: "Participant, Team Binary Brains — College-level prelim round (not the national round)",
      category: 'others',
      group: 'Hackathons',
      file: 'assets/certificates/Smart_India_Hackathon_Phase_1.pdf'
    },
    {
      title: 'Xpress Hackathon / CaseFile: The Investigation Series (PRAGYAN-2026, National Summit on Forensic Science & Cyber Intelligence)',
      issuer: 'JECRC University',
      year: '3–4 Apr 2026',
      note: 'Participant',
      category: 'others',
      group: 'Hackathons',
      file: 'assets/certificates/Xpress_hackathon_certificate_.pdf'
    },

    // Group: Workshops & Training (2)
    {
      title: 'HeLa CrossRoads Workshop',
      issuer: 'HeLa',
      year: '2025',
      note: 'Deployed first DApp on the blockchain',
      category: 'others',
      group: 'Workshops & Training',
      file: 'assets/certificates/Blockchain_workshop_certification.pdf'
    },
    {
      title: 'Digital Marketing Training (21 days)',
      issuer: 'Shri Mahaveer College with Digi Spheres',
      year: '2023',
      note: 'Participation',
      category: 'others',
      group: 'Workshops & Training',
      file: 'assets/certificates/Digital_marketing_certificate_.pdf'
    },

    // Group: Leadership & Community (5)
    {
      title: 'Cyber NetCams, Student Community',
      issuer: 'JECRC University, School of Computer Applications',
      year: '2025',
      note: 'Member',
      category: 'others',
      group: 'Leadership & Community',
      file: 'assets/certificates/cybernetcams_certificate_.pdf'
    },
    {
      title: 'DecodeX: The Code Behind Cyber Safety (Cybersecurity Workshop)',
      issuer: 'JU CyberNetCams, JECRC University',
      year: '29 Oct 2025',
      note: 'Team Member',
      category: 'others',
      group: 'Leadership & Community',
      file: 'assets/certificates/Khushi_Pathak__Certificate.pdf'
    },
    {
      title: 'Rajasthan Gyan Sabha 2026 (state-level dialogue)',
      issuer: 'JECRC University with the Rajasthan Education Department',
      year: '21–22 Mar 2026',
      note: 'Volunteer (certificate is in Hindi)',
      category: 'others',
      group: 'Leadership & Community',
      file: 'assets/certificates/Gyan_Sabha_Certificate.pdf'
    },
    {
      title: 'Mahaveer Placement Drive 2023',
      issuer: 'Shri Mahaveer College',
      year: '10 Feb 2023',
      note: 'Volunteer',
      category: 'others',
      group: 'Leadership & Community',
      file: 'assets/certificates/volenteer_1.pdf'
    },
    {
      title: 'University of Rajasthan Inter-Collegiate Basketball & Judo Tournament',
      issuer: 'Shri Mahaveer College',
      year: 'Dec 2022',
      note: 'Volunteer',
      category: 'others',
      group: 'Leadership & Community',
      file: 'assets/certificates/volenteer_2_.pdf'
    },

    // Group: Presentations (1)
    {
      title: '"Cyber Crime, Security & Digital Signature", E-Commerce and Digital Transformation Summit 2022',
      issuer: 'S.S. Jain Subodh P.G. College',
      year: '23 Dec 2022',
      note: 'Participant (no rank)',
      category: 'others',
      group: 'Presentations',
      file: 'assets/certificates/presentation_certificate_.pdf'
    }
  ];

  const OTHERS_GROUP_ORDER = [
    'Hackathons',
    'Workshops & Training',
    'Leadership & Community',
    'Presentations'
  ];

  const CERT_ICON_SVG = `
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;

  const CERT_BTN_ICON_SVG = `
    <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;

  /* ------------------------------------------------------------------------
     Footer Year
     ------------------------------------------------------------------------ */
  const footerYearEl = document.getElementById('footer-year');
  if (footerYearEl) {
    footerYearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Sticky Header Shadow & Back-to-Top Button
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('site-header');
  const backToTopBtn = document.getElementById('back-to-top');

  function handleScrollUI() {
    const y = window.scrollY || window.pageYOffset;
    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', y > 16);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', y > 400);
    }
  }

  window.addEventListener('scroll', handleScrollUI, { passive: true });
  handleScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Menu
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function setMenuOpen(isOpen) {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    primaryNav.classList.toggle('open', isOpen);
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && primaryNav.classList.contains('open')) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Active Nav Link Highlighting (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            const matches = link.getAttribute('href') === '#' + id;
            link.classList.toggle('active', matches);
          });
        });
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0
      }
    );

    sections.forEach(function (sec) {
      sectionObserver.observe(sec);
    });
  }

  /* ------------------------------------------------------------------------
     Scroll-Reveal Animations
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = Array.from(document.querySelectorAll('.reveal'));

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) {
      el.classList.add('in-view');
    });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     Certifications: Count Badges, Rendering & Accessible Tabs
     ------------------------------------------------------------------------ */
  const tabButtons = Array.from(document.querySelectorAll('[role="tab"]'));
  const tabPanel = document.getElementById('panel-certifications');

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function updateTabCounts() {
    const counts = { cyber: 0, dev: 0, ai: 0, others: 0 };
    CERTIFICATES.forEach(function (cert) {
      if (Object.prototype.hasOwnProperty.call(counts, cert.category)) {
        counts[cert.category] += 1;
      }
    });

    Object.keys(counts).forEach(function (cat) {
      const badge = document.getElementById('count-' + cat);
      if (badge) {
        badge.textContent = '(' + counts[cat] + ')';
      }
    });
  }

  function createCertCard(cert) {
    const article = document.createElement('article');
    article.className = 'card cert-card';

    const noteHtml = cert.note
      ? '<p class="cert-note">' + escapeHtml(cert.note) + '</p>'
      : '';

    article.innerHTML =
      '<div class="cert-card-top">' +
        '<span class="cert-icon-wrap" aria-hidden="true">' + CERT_ICON_SVG + '</span>' +
        '<span class="date-pill">' + escapeHtml(cert.year) + '</span>' +
      '</div>' +
      '<h4 class="cert-title">' + escapeHtml(cert.title) + '</h4>' +
      '<p class="cert-issuer">' + escapeHtml(cert.issuer) + '</p>' +
      noteHtml +
      '<div class="card-footer">' +
        '<button type="button" class="btn btn-primary btn-sm" data-cert-file="' + escapeHtml(cert.file) + '" data-cert-title="' + escapeHtml(cert.title) + '">' +
          CERT_BTN_ICON_SVG +
          '<span>View Certificate</span>' +
        '</button>' +
      '</div>';

    return article;
  }

  function renderCategory(category) {
    if (!tabPanel) return;
    tabPanel.innerHTML = '';

    const items = CERTIFICATES.filter(function (cert) {
      return cert.category === category;
    });

    if (category === 'others') {
      OTHERS_GROUP_ORDER.forEach(function (groupName) {
        const groupItems = items.filter(function (cert) {
          return cert.group === groupName;
        });
        if (groupItems.length === 0) return;

        const groupSection = document.createElement('div');
        groupSection.className = 'cert-group';

        const heading = document.createElement('h3');
        heading.className = 'cert-group-heading';
        heading.textContent = groupName;
        groupSection.appendChild(heading);

        const grid = document.createElement('div');
        grid.className = 'certs-grid';
        groupItems.forEach(function (cert) {
          grid.appendChild(createCertCard(cert));
        });

        groupSection.appendChild(grid);
        tabPanel.appendChild(groupSection);
      });
    } else {
      const grid = document.createElement('div');
      grid.className = 'certs-grid';
      items.forEach(function (cert) {
        grid.appendChild(createCertCard(cert));
      });
      tabPanel.appendChild(grid);
    }
  }

  function activateTab(tabBtn, shouldFocus) {
    const category = tabBtn.getAttribute('data-category');
    tabButtons.forEach(function (btn) {
      const isSelected = btn === tabBtn;
      btn.setAttribute('aria-selected', String(isSelected));
      btn.setAttribute('tabindex', isSelected ? '0' : '-1');
    });

    if (tabPanel) {
      tabPanel.setAttribute('aria-labelledby', tabBtn.id);
    }

    renderCategory(category);

    if (shouldFocus) {
      tabBtn.focus();
    }
  }

  tabButtons.forEach(function (btn, index) {
    btn.addEventListener('click', function () {
      activateTab(btn, false);
    });

    btn.addEventListener('keydown', function (event) {
      let targetIndex = null;
      if (event.key === 'ArrowRight') {
        targetIndex = (index + 1) % tabButtons.length;
      } else if (event.key === 'ArrowLeft') {
        targetIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      } else if (event.key === 'Home') {
        targetIndex = 0;
      } else if (event.key === 'End') {
        targetIndex = tabButtons.length - 1;
      }

      if (targetIndex !== null) {
        event.preventDefault();
        activateTab(tabButtons[targetIndex], true);
      }
    });
  });

  updateTabCounts();
  renderCategory('cyber');

  /* ------------------------------------------------------------------------
     Certificate Viewer Modal (Focus Trap, Scroll Lock, Escape & Backdrop)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('cert-modal');
  const modalTitle = document.getElementById('cert-modal-title');
  const modalBody = document.getElementById('cert-modal-body');
  const modalExternal = document.getElementById('cert-modal-external');
  const modalCloseBtn = document.getElementById('cert-modal-close');

  let lastFocusedElement = null;

  function getFocusableElements(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (el) {
      return el.offsetParent !== null;
    });
  }

  function openCertModal(filePath, title) {
    if (!modal || !modalTitle || !modalBody || !modalExternal) return;

    lastFocusedElement = document.activeElement;
    modalTitle.textContent = title || 'Certificate';
    modalExternal.setAttribute('href', filePath);
    modalBody.innerHTML = '';

    const lowerPath = filePath.toLowerCase();
    const isPdf = lowerPath.endsWith('.pdf');

    if (isPdf) {
      const obj = document.createElement('object');
      obj.data = filePath;
      obj.type = 'application/pdf';
      obj.className = 'modal-embed';
      obj.setAttribute('aria-label', title || 'Certificate PDF');

      const fallback = document.createElement('div');
      fallback.className = 'modal-fallback';
      fallback.innerHTML =
        '<p>Unable to preview this PDF inline in your browser.</p>' +
        '<p style="margin-top:0.75rem;">Use the <strong>Open in new tab</strong> button below to view or download the certificate.</p>';

      obj.appendChild(fallback);
      modalBody.appendChild(obj);
    } else {
      const img = document.createElement('img');
      img.src = filePath;
      img.alt = title || 'Certificate image';
      img.className = 'modal-image';
      modalBody.appendChild(img);
    }

    modal.hidden = false;
    document.body.classList.add('modal-open');

    if (modalCloseBtn) {
      modalCloseBtn.focus();
    }
  }

  function closeCertModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (modalBody) {
      modalBody.innerHTML = '';
    }
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  }

  // Event delegation for "View Certificate" buttons (Experience & Certifications)
  document.addEventListener('click', function (event) {
    const trigger = event.target.closest('[data-cert-file]');
    if (trigger) {
      const file = trigger.getAttribute('data-cert-file');
      const title = trigger.getAttribute('data-cert-title');
      if (file) {
        openCertModal(file, title);
      }
      return;
    }

    if (event.target.closest('[data-modal-close]')) {
      closeCertModal();
    }
  });

  // Keyboard handling for modal: Escape to close + Tab focus trap
  document.addEventListener('keydown', function (event) {
    if (!modal || modal.hidden) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeCertModal();
      return;
    }

    if (event.key === 'Tab') {
      const focusables = getFocusableElements(modal);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();
