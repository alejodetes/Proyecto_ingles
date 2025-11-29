const scrollButton = document.getElementById('scroll-biodata');
const introSection = document.getElementById('biodata');
const panels = document.querySelectorAll('.panel');

scrollButton?.addEventListener('click', () => {
  introSection?.scrollIntoView({ behavior: 'smooth' });
});

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

panels.forEach(panel => observer.observe(panel));
