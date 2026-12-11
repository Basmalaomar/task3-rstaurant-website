import { $, $$ } from './utils.js';

export function setupMobileMenu() {
  const toggle = $('#menu-toggle');
  const links = $('#nav-links');
  toggle.addEventListener('click', () => {
    const opened = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(opened));
    toggle.innerHTML = opened ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });
  $$('#nav-links a').forEach(link => link.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }));
}

export function setupMenuFilters() {
  const buttons = $$('#menu-filters [data-filter]');
  const dishes = $$('#menu-items .dish');
  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    dishes.forEach(dish => { dish.hidden = category !== 'all' && dish.dataset.category !== category; });
  }));
}

export function setupGallery() {
  const lightbox = $('#lightbox');
  const image = $('#lightbox-image');
  const close = () => { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden', 'true'); image.src = ''; };
  $$('.gallery-item').forEach(item => item.addEventListener('click', () => {
    image.src = item.dataset.full;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }));
  $('#lightbox-close').addEventListener('click', close);
  lightbox.addEventListener('click', event => { if (event.target === lightbox) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
}
