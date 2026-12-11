document.addEventListener("DOMContentLoaded", () => {
  // 1. Reading Progress Bar
  const progressBar = document.getElementById("scroll-progress-bar");

  const updateProgressBar = () => {
    if (!progressBar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  };

  window.addEventListener("scroll", updateProgressBar, { passive: true });
  updateProgressBar();

  // 2. Scrollytelling Weight Division Tracker
  const stepCards = document.querySelectorAll(".step-card");
  const scrollyWeight = document.getElementById("scrolly-weight");
  const scrollyTitle = document.getElementById("scrolly-title");
  const scrollyRate = document.getElementById("scrolly-rate");
  const scrollyBar = document.getElementById("scrolly-bar");
  const scrollyFighter = document.getElementById("scrolly-fighter");

  const activateStep = (step) => {
    if (!step) return;

    stepCards.forEach((card) => card.classList.remove("active-step"));
    step.classList.add("active-step");

    const { division, weight, rate, width, fighter } = step.dataset;

    if (scrollyWeight && weight) scrollyWeight.textContent = weight;
    if (scrollyTitle && division) scrollyTitle.textContent = division;
    if (scrollyRate && rate) scrollyRate.textContent = rate;
    if (scrollyBar && width) scrollyBar.style.width = `${width}%`;
    if (scrollyFighter && fighter) {
      scrollyFighter.innerHTML = `<strong>Key Finishers:</strong> ${fighter}`;
    }
  };

  if (stepCards.length > 0 && "IntersectionObserver" in window) {
    const stepObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activateStep(entry.target);
          }
        });
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: 0.15,
      }
    );

    stepCards.forEach((card) => stepObserver.observe(card));
  }

  // 3. Past vs. Present Fighter Roster Filter
  const filterButtons = document.querySelectorAll(".btn-custom-filter");
  const fighterItems = document.querySelectorAll(".fighter-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filterValue = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      fighterItems.forEach((item) => {
        const era = item.dataset.era;
        const shouldShow = filterValue === "all" || era === filterValue;
        item.classList.toggle("d-none", !shouldShow);
      });
    });
  });

  // 4. Scroll Reveal Animations for Charts, Quotes, and Photo Grids
  const revealElements = document.querySelectorAll(".reveal-on-scroll");

  if (revealElements.length > 0 && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }
});

