const nav = document.getElementById('nav');
const progressBar = document.getElementById('progressBar');
const menuButton = document.getElementById('menuButton');
const navLinks = document.getElementById('navLinks');

function updateScroll(){
  nav.classList.toggle('scrolled', window.scrollY > 40);
  const doc = document.documentElement;
  const max = doc.scrollHeight - doc.clientHeight;
  const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
  progressBar.style.width = pct + '%';
}
window.addEventListener('scroll', updateScroll, {passive:true});
updateScroll();

menuButton.addEventListener('click', () => {
  const open = menuButton.classList.toggle('open');
  navLinks.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuButton.classList.remove('open');
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold:0.12});

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('video').forEach(video => {
  video.muted = true;
  video.playsInline = true;
  const attempt = video.play();
  if(attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
});
