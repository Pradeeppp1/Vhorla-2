function animateNumber(element, target) {
  const duration = 2000;
  const increment = target / (duration / 16);
  let current = 0;

  const timer = setInterval(function () {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }

    const suffix = element.dataset.suffix || '';
    element.textContent = Math.floor(current) + suffix;
  }, 16);
}

function initAboutSectionAnimations() {
  const skillsSection = document.querySelector('.skills-section');
  const statsGrid = document.querySelector('.stats-grid');

  if (!skillsSection && !statsGrid) {
    return;
  }

  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
  };

  if (skillsSection) {
    const skillsObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.skill-progress').forEach(function (bar) {
            const progress = bar.getAttribute('data-progress');
            bar.style.width = progress + '%';
          });
          obs.unobserve(entry.target);
        }
      });
    }, observerOptions);

    skillsObserver.observe(skillsSection);
  }

  if (statsGrid) {
    const statsObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.stat-number').forEach(function (num) {
            const target = parseInt(num.dataset.target, 10);
            animateNumber(num, target);
          });
          obs.unobserve(entry.target);
        }
      });
    }, observerOptions);

    statsObserver.observe(statsGrid);
  }
}

document.addEventListener('DOMContentLoaded', initAboutSectionAnimations);

