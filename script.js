const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (toggle && nav) {
  function closeMenu() {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

 
// Replace the temporary Winelands landscape with the personal wedding photo when uploaded.
const storyPhoto = document.querySelector('.story-photo');
if (storyPhoto) {
  const personalPhoto = new Image();
  personalPhoto.onload = () => {
    storyPhoto.setAttribute('aria-label', 'Our wedding at La Petite Ferme in Franschhoek');
    const caption = document.querySelector('.story-photo-wrap figcaption');
    if (caption) caption.textContent = 'Our wedding at La Petite Ferme, Franschhoek';
  };
  personalPhoto.src = 'assets/photos/wedding-la-petite-ferme.webp';
}

// The photo diary is only shown if the locally hosted images have been added to the repo.
const diary = document.querySelector('#photo-diary');
if (diary) {
  diary.querySelectorAll('img[data-photo-src]').forEach(img => {
    const testImage = new Image();
    testImage.onload = () => {
      img.src = testImage.src;
      const figure = img.closest('figure');
      if (figure) figure.hidden = false;
      diary.hidden = false;
    };
    testImage.src = img.dataset.photoSrc;
  });
}
