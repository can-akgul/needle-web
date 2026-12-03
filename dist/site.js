const tabs = [...document.querySelectorAll('[role="tab"]')];

function selectTab(selectedTab) {
  for (const tab of tabs) {
    const isSelected = tab === selectedTab;
    const panel = document.getElementById(tab.getAttribute('aria-controls'));
    tab.setAttribute('aria-selected', String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
    panel.hidden = !isSelected;
  }
}

for (const [index, tab] of tabs.entries()) {
  tab.addEventListener('click', () => selectTab(tab));

  tab.addEventListener('keydown', (event) => {
    let nextIndex;
    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (index + 1) % tabs.length;
        break;
      case 'ArrowLeft':
        nextIndex = (index + tabs.length - 1) % tabs.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = tabs.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    selectTab(tabs[nextIndex]);
    tabs[nextIndex].focus();
  });
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting, intersectionRatio } of entries) {
      if (target.hasAttribute('data-brush')) {
        if (!isIntersecting) target.classList.remove('is-revealed');
        else if (intersectionRatio >= 0.75) target.classList.add('is-revealed');
        continue;
      }

      if (!isIntersecting) continue;
      target.classList.add('is-revealed');
      revealObserver.unobserve(target);
    }
  }, { threshold: [0.14, 0.75] });

  for (const element of document.querySelectorAll('[data-reveal], [data-brush]')) {
    revealObserver.observe(element);
  }
}

const heroCollage = document.querySelector('.hero-visual');

if (heroCollage) {
  const pointerMotion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let driftFrame = 0;
  let pointerX;
  let pointerY;

  function resetDrift() {
    cancelAnimationFrame(driftFrame);
    driftFrame = 0;
    heroCollage.style.removeProperty('--drift-x');
    heroCollage.style.removeProperty('--drift-y');
  }

  heroCollage.addEventListener('pointermove', (event) => {
    if (!pointerMotion.matches || event.pointerType === 'touch') return;

    pointerX = event.clientX;
    pointerY = event.clientY;
    if (driftFrame) return;

    driftFrame = requestAnimationFrame(() => {
      const { left, top, width, height } = heroCollage.getBoundingClientRect();
      heroCollage.style.setProperty('--drift-x', `${((pointerX - left) / width - 0.5) * 22}px`);
      heroCollage.style.setProperty('--drift-y', `${((pointerY - top) / height - 0.5) * 16}px`);
      driftFrame = 0;
    });
  }, { passive: true });

  heroCollage.addEventListener('pointerleave', resetDrift);
  pointerMotion.addEventListener('change', resetDrift);
}
