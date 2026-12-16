/* Shared site components: navigation and footer are maintained in /includes. */
async function loadSiteComponent(targetId, file) {
  const target = document.getElementById(targetId);
  if (!target) return;
  try {
    const response = await fetch(file);
    if (!response.ok) throw new Error(`Could not load ${file}: ${response.status}`);
    target.innerHTML = await response.text();
  } catch (error) {
    console.error(error);
    target.innerHTML = '<p class="component-error">This section could not be loaded. Please refresh the page.</p>';
  }
}

function initialiseSharedComponents() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const nav = document.getElementById('mainNav');
  if (nav) {
    nav.querySelectorAll('a').forEach(link => {
      if (link.getAttribute('href') === currentPage) {
        link.setAttribute('aria-current', 'page');
      }
    });
    const menuBtn = document.getElementById('menuBtn');
    if (menuBtn) {
      menuBtn.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        menuBtn.textContent = isOpen ? '✕ Close' : '☰ Menu';
      });
      nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = '☰ Menu';
      }));
    }
  }
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
}

Promise.all([
  loadSiteComponent('site-header', 'includes/navigation.html'),
  loadSiteComponent('site-footer', 'includes/footer.html')
]).then(initialiseSharedComponents);

// Gallery image enlargement.
const lightbox = document.getElementById('photoLightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
if (lightbox && lightboxImage) {
  document.querySelectorAll('.gallery-open').forEach(button => button.addEventListener('click', () => {
    const image = button.querySelector('img');
    lightboxImage.src = button.dataset.full;
    lightboxImage.alt = image ? image.alt : 'School photograph';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }));
  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightboxImage.src = '';
    document.body.style.overflow = '';
  };
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
  });
}
