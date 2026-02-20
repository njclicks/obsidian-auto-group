const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.16 });

document.querySelectorAll('[data-animate]').forEach((el) => observer.observe(el));

const layer = document.querySelector('.page-transition');
document.querySelectorAll('a[data-nav]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http')) return;
    e.preventDefault();
    layer.classList.add('active');
    setTimeout(() => (window.location.href = href), 280);
  });
});
