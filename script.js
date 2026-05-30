const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.13 });
reveals.forEach((el) => observer.observe(el));

const topbar = document.getElementById('topbar');
window.addEventListener('scroll', () => {
  topbar.style.background = window.scrollY > 30
    ? 'rgba(7, 10, 15, 0.88)'
    : 'rgba(7, 10, 15, 0.68)';
});
