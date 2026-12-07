const landingNav = document.querySelector('.landing-nav');

if (landingNav) {
  const menuToggle = landingNav.querySelector('.nav-toggle');
  const mobileNav = window.matchMedia('(max-width: 800px)');

  function closeMenu() {
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  menuToggle.hidden = false;
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
  });

  landingNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  landingNav.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !landingNav.contains(event.relatedTarget)) closeMenu();
  });

  document.addEventListener('click', (event) => {
    if (!landingNav.contains(event.target)) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || menuToggle.getAttribute('aria-expanded') !== 'true') return;
    closeMenu();
    menuToggle.focus();
  });

  mobileNav.addEventListener('change', closeMenu);
}

const guideList = document.querySelector('.guide-list');

if (guideList) {
  function openGuide(hash) {
    const guide = document.getElementById(hash.slice(1));
    if (guideList.contains(guide)) guide.open = true;
  }

  openGuide(location.hash);
  window.addEventListener('hashchange', () => openGuide(location.hash));

  for (const card of document.querySelectorAll('.guide-card')) {
    card.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      openGuide(card.hash);
    });
  }
}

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

function selectLinkedTab() {
  const linkedTab = tabs.find((tab) => location.hash === `#${tab.dataset.screen}`);
  if (linkedTab) selectTab(linkedTab);
}

selectLinkedTab();
window.addEventListener('hashchange', selectLinkedTab);

for (const link of document.querySelectorAll('.product-feature[href^="#screen-"]')) {
  link.addEventListener('click', () => {
    if (link.hash === location.hash) selectLinkedTab();
  });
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

const hoardingBoard = document.querySelector('.hoarding-notes');

if (hoardingBoard) {
  const replayButton = document.querySelector('.hoarding-replay');
  const library = hoardingBoard.querySelector('.hoarding-library');

  function setHoardingStage(stage) {
    hoardingBoard.dataset.stage = stage;
    if (stage === 'scattered') replayButton.textContent = 'Organize saves';
    else if (reducedMotion.matches) replayButton.textContent = 'Show scattered saves';
    else replayButton.textContent = 'Replay animation';
  }

  setHoardingStage(reducedMotion.matches ? 'organized' : 'scattered');
  replayButton.hidden = false;

  replayButton.addEventListener('click', () => {
    if (reducedMotion.matches) {
      setHoardingStage(hoardingBoard.dataset.stage === 'organized' ? 'scattered' : 'organized');
      return;
    }

    if (hoardingBoard.dataset.stage === 'playing') {
      for (const animation of hoardingBoard.getAnimations({ subtree: true })) animation.currentTime = 0;
    } else {
      setHoardingStage('playing');
    }
  });

  library.addEventListener('animationend', (event) => {
    if (event.animationName === 'reveal-library') setHoardingStage('organized');
  });

  reducedMotion.addEventListener('change', () => setHoardingStage('organized'));

  if ('IntersectionObserver' in window) {
    const hoardingObserver = new IntersectionObserver((entries) => {
      const { intersectionRatio } = entries.at(-1);
      hoardingBoard.toggleAttribute('data-paused', intersectionRatio < 0.4);

      if (!reducedMotion.matches && intersectionRatio >= 0.65 && hoardingBoard.dataset.stage === 'scattered') {
        setHoardingStage('playing');
      }
    }, { threshold: [0.4, 0.65] });

    hoardingObserver.observe(hoardingBoard);
  }
}

const workflowSteps = document.querySelector('.workflow-steps');

if (workflowSteps) {
  const shareButton = workflowSteps.querySelector('.workflow-share-label');
  const needleButton = workflowSteps.querySelector('.workflow-needle-target');
  const feedback = workflowSteps.querySelector('.workflow-feedback');

  function setWorkflowStage(stage) {
    workflowSteps.dataset.stage = stage;
    shareButton.setAttribute('aria-pressed', String(stage === 'sharing'));
    needleButton.disabled = stage === 'ready';
    needleButton.setAttribute('aria-disabled', String(stage === 'saved'));
    feedback.textContent = stage === 'saved' ? 'Recipe saved' : '';
  }

  setWorkflowStage('ready');
  shareButton.disabled = false;

  shareButton.addEventListener('click', () => {
    setWorkflowStage(workflowSteps.dataset.stage === 'sharing' ? 'ready' : 'sharing');
  });

  needleButton.addEventListener('click', () => {
    if (workflowSteps.dataset.stage === 'sharing') setWorkflowStage('saved');
  });
}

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
