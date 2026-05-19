(function () {
  "use strict";

  document.body.classList.add("is-loading");

  const state = {
    activeCategory: "All",
    salary: 45,
    query: "",
    savedJobs: new Set()
  };

  const services = [
    ["Executive Recruitment", "Leadership search with rigorous signal mapping and senior candidate engagement.", ["Board-ready shortlists", "Confidential outreach"]],
    ["Technical Hiring", "Mechanical, electrical, CNC, telecom, engineering, and plant talent pipelines.", ["Skill validation", "Fast deployment"]],
    ["Industrial Staffing", "Reliable workforce supply for plants, production lines, logistics, and operations.", ["Shift-ready teams", "Compliance support"]],
    ["IT Recruitment", "Modern IT hiring for support, development, infrastructure, and service delivery teams.", ["Screened profiles", "Role-fit matching"]],
    ["HR Consulting", "Practical HR guidance for hiring systems, policies, workforce planning, and retention.", ["Process audits", "Talent strategy"]],
    ["Workforce Management", "Scalable coordination for attendance, documentation, onboarding, and deployment.", ["Workforce cockpit", "Operational clarity"]],
    ["Campus Hiring", "Structured fresher drives, institute engagement, screening, and interview coordination.", ["Drive planning", "Candidate nurturing"]],
    ["Fresher Placement", "Career launch support for high-potential entry-level candidates across industries.", ["Resume readiness", "Interview prep"]],
    ["Payroll Support", "Lightweight payroll coordination and documentation support for growing teams.", ["Clean records", "On-time cycles"]],
    ["Permanent Staffing", "High-confidence permanent placements for core business and operational roles.", ["Retention focus", "Cultural alignment"]],
    ["Temporary Staffing", "Flexible staffing support for seasonal demand, projects, and rapid ramp-ups.", ["Agile workforce", "Quick activation"]],
    ["Talent Intelligence", "Market mapping, role benchmarking, hiring insights, and talent availability signals.", ["Hiring analytics", "Market pulse"]]
  ];

  const jobs = [
    { id: 1, title: "ITI Fitter Trainee", category: "ITI", location: "Adityapur", salary: 18, type: "Full-time", tags: ["Fresher", "Plant", "Training"], summary: "Entry-level ITI fitter role with structured shop-floor training and fast onboarding." },
    { id: 2, title: "Mechanical Maintenance Engineer", category: "Mechanical", location: "Jamshedpur", salary: 42, type: "Full-time", tags: ["Maintenance", "Plant", "Diploma"], summary: "Preventive maintenance, machine uptime, and industrial operations support." },
    { id: 3, title: "Electrical Technician", category: "Electrical", location: "Gamharia", salary: 28, type: "Full-time", tags: ["Panel", "Wiring", "Shift"], summary: "Electrical maintenance and troubleshooting for production environments." },
    { id: 4, title: "Automobile Assembly Operator", category: "Automobile", location: "Adityapur", salary: 22, type: "Contract", tags: ["Assembly", "Quality", "Line"], summary: "Assembly-line production role for automobile component operations." },
    { id: 5, title: "CNC Machine Operator", category: "CNC", location: "Jamshedpur", salary: 34, type: "Full-time", tags: ["CNC", "VMC", "Precision"], summary: "CNC operation, measurements, and quality discipline for precision components." },
    { id: 6, title: "Telecom Field Executive", category: "Telecom", location: "Jharkhand", salary: 24, type: "Field", tags: ["Network", "Fiber", "Travel"], summary: "Telecom field support with network deployment and customer coordination." },
    { id: 7, title: "Customer Support Associate", category: "BPO", location: "Jamshedpur", salary: 20, type: "Full-time", tags: ["Voice", "Support", "Fresher"], summary: "Professional support role for candidates with communication skills and discipline." },
    { id: 8, title: "IT Support Engineer", category: "IT", location: "Jamshedpur", salary: 38, type: "Full-time", tags: ["Desktop", "Network", "Ticketing"], summary: "Infrastructure and end-user support for enterprise IT environments." },
    { id: 9, title: "Graduate Engineer Trainee", category: "Engineering", location: "Adityapur", salary: 32, type: "Full-time", tags: ["GET", "Production", "Quality"], summary: "Engineering fresher opportunity across quality, production, and maintenance teams." },
    { id: 10, title: "Fresher Hiring Drive", category: "Fresher", location: "Jamshedpur", salary: 16, type: "Walk-in", tags: ["Immediate", "Training", "Multiple"], summary: "Open fresher hiring for operations, support, production, and trainee roles." }
  ];

  const industries = [
    ["Manufacturing", "Production workforce, operators, supervisors, and maintenance talent."],
    ["Automobile", "Assembly, quality, component, service, and engineering hiring support."],
    ["Telecom", "Field executives, network support, fiber operations, and service teams."],
    ["Healthcare", "Operational hiring, support roles, and facility workforce coordination."],
    ["Construction", "Site staffing, supervisors, technicians, and project manpower."],
    ["Logistics", "Warehouse, dispatch, fleet, and supply chain workforce support."],
    ["FMCG", "Sales, distribution, warehouse, and front-line staffing solutions."],
    ["IT Services", "Support engineers, helpdesk, infrastructure, and digital roles."],
    ["Security", "Screened guards, supervisors, and facility protection teams."],
    ["BPO", "Voice, non-voice, customer support, and service delivery hiring."],
    ["Engineering", "Diploma, graduate, design, production, and quality professionals."],
    ["Industrial Plants", "Shift-ready staffing for plant operations and maintenance."]
  ];

  const process = [
    ["Requirement Analysis", "Role, shift, salary, location, urgency, and success profile are mapped."],
    ["Talent Intelligence", "Market availability and candidate pipelines are scored."],
    ["AI Matching", "Profiles are matched through skill, location, salary, and readiness signals."],
    ["Candidate Screening", "Shortlists are validated through practical fit and communication checks."],
    ["Interview Coordination", "Interview loops are scheduled with disciplined follow-through."],
    ["Hiring", "Offer alignment, joining timelines, and documentation are managed."],
    ["Onboarding", "Candidate activation and early-stage coordination reduce drop-offs."]
  ];

  const testimonials = [
    ["SCS helped us close urgent industrial roles with speed and unusual clarity. Their team understands ground reality.", "Operations Head", "Manufacturing Partner"],
    ["The shortlists felt precise. We saved time because candidates were already aligned to salary, location, and shift expectations.", "HR Manager", "Automobile Supplier"],
    ["Their fresher and ITI pipeline is strong. Coordination was consistent from screening to joining.", "Plant Admin", "Industrial Client"],
    ["Professional, responsive, and structured. A dependable partner for recurring hiring demand.", "Founder", "Service Company"]
  ];

  const insights = [
    ["Interview preparation", "How candidates can turn industrial interviews into confident conversations.", "linear-gradient(135deg, rgba(34,119,255,.38), rgba(85,231,255,.12))"],
    ["Resume tips", "A field-tested resume format for fresher and ITI candidates.", "linear-gradient(135deg, rgba(255,94,168,.32), rgba(123,97,255,.18))"],
    ["Career growth", "How early-career workers can build reliability signals employers notice.", "linear-gradient(135deg, rgba(117,240,160,.28), rgba(34,119,255,.12))"],
    ["Industry hiring trends", "Why manufacturing and telecom teams need faster staffing systems.", "linear-gradient(135deg, rgba(255,196,107,.28), rgba(255,94,168,.12))"],
    ["HR insights", "The hidden cost of slow shortlisting in high-volume hiring.", "linear-gradient(135deg, rgba(85,231,255,.24), rgba(245,248,255,.08))"],
    ["Recruitment news", "Jharkhand hiring signals across industrial and service sectors.", "linear-gradient(135deg, rgba(123,97,255,.28), rgba(47,240,188,.12))"]
  ];

  const serviceRoot = document.querySelector("[data-services]");
  const industryRoot = document.querySelector("[data-industries]");
  const processRoot = document.querySelector("[data-process]");
  const testimonialRoot = document.querySelector("[data-testimonials]");
  const insightRoot = document.querySelector("[data-insights]");
  const jobGrid = document.querySelector("[data-job-grid]");
  const categoryTabs = document.querySelector("[data-category-tabs]");
  const jobCount = document.querySelector("#jobCount");
  const salaryRange = document.querySelector("#salaryRange");
  const salaryValue = document.querySelector("#salaryValue");
  const jobSearch = document.querySelector("#jobSearch");
  const modal = document.querySelector("[data-job-modal]");
  const modalContent = document.querySelector("[data-modal-content]");
  const toast = document.querySelector("[data-toast]");

  function iconMarkup(index) {
    const shapes = [
      '<circle cx="25" cy="25" r="18"/><path d="M25 7v36M7 25h36"/>',
      '<path d="M8 34 20 14l10 16 7-9 7 13"/><path d="M8 40h36"/>',
      '<rect x="8" y="10" width="34" height="30" rx="6"/><path d="M16 22h18M16 30h12"/>',
      '<path d="M10 18h30v22H10z"/><path d="M18 18v-5h14v5M18 29h14"/>'
    ];
    return `<svg viewBox="0 0 50 50" aria-hidden="true">${shapes[index % shapes.length]}</svg>`;
  }

  function renderStaticContent() {
    serviceRoot.innerHTML = services.map((item, index) => `
      <article class="service-card magnetic reveal" tabindex="0">
        <div class="service-icon">${iconMarkup(index)}</div>
        <h3>${item[0]}</h3>
        <p>${item[1]}</p>
        <div class="service-details" aria-hidden="true">
          <span class="service-chip">${item[2][0]}</span>
          <span class="service-chip">${item[2][1]}</span>
        </div>
        <button class="service-toggle" type="button" aria-label="Expand ${item[0]}">+</button>
      </article>
    `).join("");

    industryRoot.innerHTML = industries.map(([title, text]) => `
      <article class="industry-card reveal">
        <div class="industry-holo" aria-hidden="true"></div>
        <span>${title.split(" ")[0]}</span>
        <h3>${title}</h3>
        <p>${text}</p>
      </article>
    `).join("");

    processRoot.innerHTML = process.map(([title, text], index) => `
      <article class="process-step${index === 0 ? " is-active" : ""}" tabindex="0">
        <strong>${String(index + 1).padStart(2, "0")}</strong>
        <h3>${title}</h3>
        <p>${text}</p>
      </article>
    `).join("");

    testimonialRoot.innerHTML = testimonials.map(([quote, name, role]) => `
      <article class="swiper-slide testimonial-card">
        <blockquote>“${quote}”</blockquote>
        <footer>
          <span><strong>${name}</strong><br>${role}</span>
          <span class="avatar-chip">${name.slice(0, 1)}</span>
        </footer>
      </article>
    `).join("");

    insightRoot.innerHTML = insights.map(([category, title, background]) => `
      <article class="insight-card reveal" style="--image: ${background}">
        <span>${category}</span>
        <h3>${title}</h3>
        <p>Curated guidance from the Shivanshi Career Solution talent desk.</p>
      </article>
    `).join("");
  }

  function renderCategories() {
    const categories = ["All", ...new Set(jobs.map((job) => job.category))];
    categoryTabs.innerHTML = categories.map((category) => `
      <button type="button" class="${category === state.activeCategory ? "is-active" : ""}" data-category="${category}">${category}</button>
    `).join("");
  }

  function renderJobs() {
    const query = state.query.trim().toLowerCase();
    const filtered = jobs.filter((job) => {
      const text = `${job.title} ${job.category} ${job.location} ${job.tags.join(" ")}`.toLowerCase();
      return (state.activeCategory === "All" || job.category === state.activeCategory)
        && job.salary <= state.salary
        && (!query || text.includes(query));
    });

    jobCount.textContent = `${filtered.length} role${filtered.length === 1 ? "" : "s"} matched`;

    if (!filtered.length) {
      jobGrid.innerHTML = `<article class="job-card"><h3>No matching roles</h3><p>Adjust the category, salary range, or search phrase to discover more openings.</p></article>`;
      return;
    }

    jobGrid.innerHTML = filtered.map((job) => `
      <article class="job-card reveal is-visible" data-job-id="${job.id}">
        <div class="job-card__top">
          <div>
            <h3>${job.title}</h3>
            <div class="job-card__meta">
              <span>${job.location}</span>
              <span>₹${job.salary}k / month</span>
              <span>${job.type}</span>
            </div>
          </div>
          <button class="job-save ${state.savedJobs.has(job.id) ? "is-saved" : ""}" type="button" aria-label="Save ${job.title}" data-save-job="${job.id}">★</button>
        </div>
        <p>${job.summary}</p>
        <div class="job-tags">${job.tags.map((tag) => `<span class="job-tag">${tag}</span>`).join("")}</div>
        <div class="job-card__actions">
          <button class="btn btn--primary" type="button" data-apply-job="${job.id}">Apply Now</button>
          <a class="btn btn--glass" href="https://wa.me/917947152767?text=${encodeURIComponent(`I want to apply for ${job.title}`)}" target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
      </article>
    `).join("");
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  function openApplyModal(jobId) {
    const job = jobs.find((item) => item.id === Number(jobId));
    if (!job) return;
    modalContent.innerHTML = `
      <div class="modal-job">
        <p class="eyebrow"><span></span>${job.category} Opening</p>
        <h2 id="modalTitle">${job.title}</h2>
        <p>${job.summary}</p>
        <div class="job-card__meta">
          <span>${job.location}</span>
          <span>₹${job.salary}k / month</span>
          <span>${job.type}</span>
        </div>
        <div class="resume-upload">
          <strong>Resume upload</strong>
          <span>Attach your resume and our team will coordinate the next step.</span>
          <input type="file" accept=".pdf,.doc,.docx" data-resume-input>
          <button class="btn btn--primary" type="button" data-submit-application="${job.id}">Submit Application</button>
          <a class="btn btn--glass" href="https://wa.me/917947152767?text=${encodeURIComponent(`Hello Shivanshi Career Solution, I want to apply for ${job.title}.`)}" target="_blank" rel="noreferrer">Apply on WhatsApp</a>
        </div>
      </div>
    `;
    modal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  function setupPreloader() {
    const loader = document.querySelector(".preloader");
    const progress = document.querySelector(".preloader__line span");
    const count = document.querySelector(".preloader__count");
    let value = 0;
    progress.style.transition = "width 1120ms cubic-bezier(0.16, 1, 0.3, 1)";

    setTimeout(() => {
      progress.style.width = "100%";
    }, 40);

    const ticker = setInterval(() => {
      value = Math.min(value + 8 + Math.round(Math.random() * 10), 100);
      progress.style.width = `${value}%`;
      count.textContent = `${value}%`;
      if (value >= 100) clearInterval(ticker);
    }, 90);

    setTimeout(() => {
      clearInterval(ticker);
      progress.style.width = "100%";
      count.textContent = "100%";
      loader.classList.add("is-hidden");
      document.body.classList.remove("is-loading");
      revealVisible();
    }, 1340);
  }

  function setupSmoothScroll() {
    if (window.Lenis) {
      const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 });
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }

  function setupHeader() {
    const header = document.querySelector("[data-header]");
    const links = Array.from(document.querySelectorAll(".nav-links a, .mobile-menu a"));
    const toggle = document.querySelector("[data-menu-toggle]");
    let lastY = window.scrollY;

    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 30);
      header.classList.toggle("is-hidden", y > 300 && y > lastY);
      lastY = y;
    }, { passive: true });

    toggle.addEventListener("click", () => {
      const open = !document.body.classList.contains("menu-open");
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        document.body.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    const sections = links
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: "-42% 0px -52% 0px" });

    sections.forEach((section) => observer.observe(section));
  }

  function setupCursor() {
    const cursor = document.querySelector(".cursor");
    const dot = document.querySelector(".cursor-dot");
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;

    if (matchMedia("(hover: none), (pointer: coarse)").matches) return;
    document.body.classList.add("has-cursor");

    window.addEventListener("pointermove", (event) => {
      x = event.clientX;
      y = event.clientY;
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      document.documentElement.style.setProperty("--mouse-x", `${(x / window.innerWidth) * 100}%`);
      document.documentElement.style.setProperty("--mouse-y", `${(y / window.innerHeight) * 100}%`);
    }, { passive: true });

    function animate() {
      cx += (x - cx) * 0.16;
      cy += (y - cy) * 0.16;
      cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      requestAnimationFrame(animate);
    }
    animate();

    document.addEventListener("pointerover", (event) => {
      if (event.target.closest("a, button, .service-card, .job-card, input, textarea, select")) {
        document.body.classList.add("cursor-active");
      }
    });
    document.addEventListener("pointerout", (event) => {
      if (event.target.closest("a, button, .service-card, .job-card, input, textarea, select")) {
        document.body.classList.remove("cursor-active");
      }
    });
  }

  function setupMagnetic() {
    document.addEventListener("pointermove", (event) => {
      const target = event.target.closest(".magnetic, .service-card, .btn");
      if (!target || matchMedia("(hover: none), (pointer: coarse)").matches) return;
      const rect = target.getBoundingClientRect();
      const mx = ((event.clientX - rect.left) / rect.width) * 100;
      const my = ((event.clientY - rect.top) / rect.height) * 100;
      target.style.setProperty("--mx", `${mx}%`);
      target.style.setProperty("--my", `${my}%`);
      if (target.classList.contains("magnetic") || target.classList.contains("btn")) {
        const dx = (event.clientX - rect.left - rect.width / 2) * 0.16;
        const dy = (event.clientY - rect.top - rect.height / 2) * 0.16;
        target.style.transform = `translate(${dx}px, ${dy}px)`;
      }
      if (target.classList.contains("service-card")) {
        const rx = (event.clientY - rect.top - rect.height / 2) * -0.035;
        const ry = (event.clientX - rect.left - rect.width / 2) * 0.035;
        target.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-5px)`;
      }
    });

    document.addEventListener("pointerleave", resetMagnetic, true);
    document.addEventListener("pointerout", (event) => {
      if (event.target.closest(".magnetic, .service-card, .btn")) resetMagnetic(event);
    }, true);

    function resetMagnetic(event) {
      const target = event.target.closest ? event.target.closest(".magnetic, .service-card, .btn") : null;
      if (target) target.style.transform = "";
    }
  }

  function revealVisible() {
    document.querySelectorAll(".reveal").forEach((item) => {
      const rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) item.classList.add("is-visible");
    });
  }

  function setupReveals() {
    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      gsap.utils.toArray(".reveal").forEach((item) => {
        gsap.to(item, {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 86%"
          }
        });
      });
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
  }

  function setupCounters() {
    const counters = document.querySelectorAll("[data-count]");
    const animateCounter = (element) => {
      const target = Number(element.dataset.count);
      const duration = 1300;
      const start = performance.now();
      const formatter = new Intl.NumberFormat("en-IN");
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = formatter.format(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    };

    const seen = new WeakSet();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !seen.has(entry.target)) {
          seen.add(entry.target);
          animateCounter(entry.target);
        }
      });
    }, { threshold: 0.4 });

    counters.forEach((counter) => observer.observe(counter));
  }

  function setupServiceInteractions() {
    document.addEventListener("click", (event) => {
      const serviceButton = event.target.closest(".service-toggle");
      if (serviceButton) {
        const card = serviceButton.closest(".service-card");
        const expanded = card.classList.toggle("is-expanded");
        card.querySelector(".service-details").setAttribute("aria-hidden", String(!expanded));
        serviceButton.textContent = expanded ? "−" : "+";
      }

      const processStep = event.target.closest(".process-step");
      if (processStep) {
        document.querySelectorAll(".process-step").forEach((item) => item.classList.remove("is-active"));
        processStep.classList.add("is-active");
      }
    });
  }

  function setupJobs() {
    renderCategories();
    renderJobs();

    categoryTabs.addEventListener("click", (event) => {
      const button = event.target.closest("[data-category]");
      if (!button) return;
      state.activeCategory = button.dataset.category;
      renderCategories();
      renderJobs();
    });

    salaryRange.addEventListener("input", () => {
      state.salary = Number(salaryRange.value);
      salaryValue.textContent = `₹${state.salary}k`;
      renderJobs();
    });

    jobSearch.addEventListener("input", () => {
      state.query = jobSearch.value;
      renderJobs();
    });

    document.querySelector("[data-reset-jobs]").addEventListener("click", () => {
      state.activeCategory = "All";
      state.salary = 45;
      state.query = "";
      salaryRange.value = "45";
      salaryValue.textContent = "₹45k";
      jobSearch.value = "";
      renderCategories();
      renderJobs();
    });

    jobGrid.addEventListener("click", (event) => {
      const saveButton = event.target.closest("[data-save-job]");
      const applyButton = event.target.closest("[data-apply-job]");

      if (saveButton) {
        const id = Number(saveButton.dataset.saveJob);
        if (state.savedJobs.has(id)) {
          state.savedJobs.delete(id);
          showToast("Job removed from saved roles.");
        } else {
          state.savedJobs.add(id);
          showToast("Job saved to your shortlist.");
        }
        renderJobs();
      }

      if (applyButton) openApplyModal(applyButton.dataset.applyJob);
    });
  }

  function setupModal() {
    document.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-modal]")) closeModal();
      const submit = event.target.closest("[data-submit-application]");
      if (submit) {
        showToast("Application captured. Shivanshi Career Solution will connect soon.");
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) closeModal();
    });
  }

  function setupContactForm() {
    const form = document.querySelector("[data-contact-form]");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = data.get("name") || "there";
      showToast(`Thank you, ${name}. Your inquiry is ready for our team.`);
      form.reset();
    });
  }

  function setupSwiper() {
    if (window.Swiper) {
      new Swiper(".testimonial-swiper", {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 16,
        speed: 900,
        autoplay: { delay: 3200, disableOnInteraction: false },
        breakpoints: {
          760: { slidesPerView: 2 },
          1100: { slidesPerView: 3 }
        }
      });
      return;
    }

    const wrapper = testimonialRoot;
    let offset = 0;
    setInterval(() => {
      offset = (offset + 1) % testimonials.length;
      wrapper.style.transform = `translateX(-${offset * 320}px)`;
    }, 3200);
  }

  function setupCanvasScene() {
    const canvas = document.querySelector("#neuralCanvas");
    const context = canvas.getContext("2d");
    const points = [];
    let width = 0;
    let height = 0;
    let mouse = { x: 0, y: 0 };

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = Math.max(window.innerHeight, 760);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      points.length = 0;
      const count = Math.round(Math.min(82, Math.max(42, width / 18)));
      for (let i = 0; i < count; i += 1) {
        points.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.34,
          vy: (Math.random() - 0.5) * 0.34,
          r: Math.random() * 1.8 + 0.6
        });
      }
    }

    let lastDraw = 0;
    function draw(now) {
      if (now - lastDraw < 33) {
        requestAnimationFrame(draw);
        return;
      }
      lastDraw = now;
      context.clearRect(0, 0, width, height);
      const gradient = context.createRadialGradient(mouse.x || width * 0.5, mouse.y || height * 0.4, 0, mouse.x || width * 0.5, mouse.y || height * 0.4, width * 0.55);
      gradient.addColorStop(0, "rgba(85,231,255,0.10)");
      gradient.addColorStop(1, "rgba(0,0,0,0)");
      context.fillStyle = gradient;
      context.fillRect(0, 0, width, height);

      for (let i = 0; i < points.length; i += 1) {
        const p = points[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        for (let j = i + 1; j < points.length; j += 1) {
          const q = points[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 118) {
            context.strokeStyle = `rgba(85,231,255,${(1 - dist / 118) * 0.18})`;
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(p.x, p.y);
            context.lineTo(q.x, q.y);
            context.stroke();
          }
        }

        const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (md < 170) {
          context.strokeStyle = `rgba(255,94,168,${(1 - md / 170) * 0.28})`;
          context.beginPath();
          context.moveTo(p.x, p.y);
          context.lineTo(mouse.x, mouse.y);
          context.stroke();
        }

        context.fillStyle = "rgba(245,248,255,0.72)";
        context.beginPath();
        context.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        context.fill();
      }
      requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", (event) => {
      mouse = { x: event.clientX, y: event.clientY };
    }, { passive: true });

    resize();
    requestAnimationFrame(draw);
  }

  function setupThreeEnhancement() {
    if (!window.THREE) return;
    const holder = document.querySelector(".dashboard-orbit");
    if (!holder) return;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(holder.clientWidth, holder.clientHeight);
    renderer.domElement.setAttribute("aria-hidden", "true");
    holder.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, holder.clientWidth / holder.clientHeight, 0.1, 100);
    camera.position.z = 4;

    const geometry = new THREE.TorusKnotGeometry(1.05, 0.015, 130, 12);
    const material = new THREE.MeshBasicMaterial({ color: 0x55e7ff, transparent: true, opacity: 0.64 });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    function resize() {
      if (!holder.clientWidth || !holder.clientHeight) return;
      renderer.setSize(holder.clientWidth, holder.clientHeight);
      camera.aspect = holder.clientWidth / holder.clientHeight;
      camera.updateProjectionMatrix();
    }

    let lastThreeFrame = 0;
    function animate(now) {
      if (document.hidden || now - lastThreeFrame < 33) {
        requestAnimationFrame(animate);
        return;
      }
      lastThreeFrame = now;
      mesh.rotation.x += 0.004;
      mesh.rotation.y += 0.006;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    }

    window.addEventListener("resize", resize);
    resize();
    animate();
  }

  function drawAnalyticsChart() {
    const canvas = document.querySelector("#analyticsChart");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const padding = 54;
    const values = [28, 44, 52, 68, 78, 88, 95];
    const labels = ["Analysis", "Pipeline", "Match", "Screen", "Interview", "Hire", "Onboard"];

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,255,255,0.04)";
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 5; i += 1) {
      const y = padding + ((h - padding * 2) / 4) * i;
      ctx.strokeStyle = "rgba(255,255,255,0.08)";
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(w - padding, y);
      ctx.stroke();
    }

    const points = values.map((value, index) => ({
      x: padding + ((w - padding * 2) / (values.length - 1)) * index,
      y: h - padding - (value / 100) * (h - padding * 2)
    }));

    const gradient = ctx.createLinearGradient(0, padding, 0, h - padding);
    gradient.addColorStop(0, "rgba(85,231,255,0.46)");
    gradient.addColorStop(1, "rgba(34,119,255,0)");
    ctx.beginPath();
    points.forEach((point, index) => {
      if (index === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });
    ctx.lineTo(w - padding, h - padding);
    ctx.lineTo(padding, h - padding);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.strokeStyle = "#55e7ff";
    ctx.lineWidth = 4;
    ctx.shadowColor = "rgba(85,231,255,0.6)";
    ctx.shadowBlur = 18;
    ctx.beginPath();
    points.forEach((point, index) => {
      if (index === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });
    ctx.stroke();
    ctx.shadowBlur = 0;

    points.forEach((point, index) => {
      ctx.fillStyle = index === points.length - 1 ? "#ffc46b" : "#f5f8ff";
      ctx.beginPath();
      ctx.arc(point.x, point.y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(245,248,255,0.72)";
      ctx.font = "12px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(labels[index], point.x, h - 20);
    });
  }

  function setupBarba() {
    if (window.barba) {
      try {
        window.barba.init({
          preventRunning: true,
          prevent: ({ el }) => {
            const href = el && el.getAttribute ? el.getAttribute("href") : "";
            return !href || href.startsWith("#") || href.startsWith("tel:") || href.startsWith("https://wa.me") || el.target === "_blank";
          },
          transitions: [{
            name: "soft-fade",
            once() {},
            leave(data) {
              if (!window.gsap) return Promise.resolve();
              return gsap.to(data.current.container, { opacity: 0, duration: 0.2 });
            },
            enter(data) {
              if (!window.gsap) return;
              gsap.from(data.next.container, { opacity: 0, duration: 0.28 });
            }
          }]
        });
      } catch (error) {
        console.info("Barba enhancement skipped", error);
      }
    }
  }

  function setupShery() {
    if (!window.Shery) return;
    try {
      if (typeof window.Shery.makeMagnet === "function") {
        window.Shery.makeMagnet(".magnetic", {
          ease: "cubic-bezier(0.16, 1, 0.3, 1)",
          duration: 0.85
        });
      }
    } catch (error) {
      console.info("Shery enhancement skipped", error);
    }
  }

  function setupLottie() {
    const target = document.querySelector("[data-lottie]");
    if (!target || !window.lottie) return;
    try {
      window.lottie.loadAnimation({
        container: target,
        renderer: "svg",
        loop: true,
        autoplay: true,
        path: target.dataset.lottie
      });
      target.classList.add("has-lottie");
    } catch (error) {
      console.info("Lottie enhancement skipped", error);
    }
  }

  function bindGlobalEvents() {
    document.addEventListener("click", (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const target = document.querySelector(anchor.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function init() {
    renderStaticContent();
    setupPreloader();
    setupSmoothScroll();
    setupHeader();
    setupCursor();
    setupMagnetic();
    setupReveals();
    setupCounters();
    setupServiceInteractions();
    setupJobs();
    setupModal();
    setupContactForm();
    setupSwiper();
    setupCanvasScene();
    setupThreeEnhancement();
    drawAnalyticsChart();
    setupLottie();
    setupBarba();
    bindGlobalEvents();
    revealVisible();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
