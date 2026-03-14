const revealElements = document.querySelectorAll('.reveal-on-scroll');

const revealOnScroll = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealOnScroll.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.18,
});

revealElements.forEach((element) => revealOnScroll.observe(element));

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? scrollTop / docHeight : 0;

  const darkStop = Math.max(0, 32 - progress * 14);
  const lightStart = Math.min(100, 72 + progress * 8);

  document.body.style.background = `
    radial-gradient(circle at top, rgba(32, 42, 72, ${0.32 - progress * 0.12}), transparent 30%),
    linear-gradient(180deg, #000 0%, #0c1118 ${darkStop}%, #edf2fb ${lightStart}%, #f9fbff 100%)
  `;
});
