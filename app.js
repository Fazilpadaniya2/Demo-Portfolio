document.addEventListener('DOMContentLoaded', () => {
  const animatedEls = document.querySelectorAll('[data-animate]');

  if (!('IntersectionObserver' in window) || animatedEls.length === 0) {
    animatedEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            entry.target.classList.remove('is-visible');
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -10% 0px',
      }
    );

    animatedEls.forEach((element) => observer.observe(element));
  }

  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  progressBar.setAttribute('aria-hidden', 'true');

  const progressFill = document.createElement('span');
  progressFill.className = 'scroll-progress__fill';

  progressBar.appendChild(progressFill);
  document.body.appendChild(progressBar);

  const updateProgress = () => {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    const track = scrollHeight - clientHeight;
    const progress = track > 0 ? (scrollTop / track) * 100 : 0;
    const boundedProgress = Math.min(Math.max(progress, 0), 100);
    progressFill.style.setProperty('--scroll-progress', `${boundedProgress}%`);
  };

  updateProgress();
  document.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
});
