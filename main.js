import { $, isValidEmail } from './utils.js';
import { setupMobileMenu, setupMenuFilters, setupGallery } from './ui.js';

setupMobileMenu();
setupMenuFilters();
setupGallery();

const form = $('#contact-form');
const feedback = $('#form-feedback');
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = $('#name').value.trim();
  const email = $('#email').value.trim();
  const message = $('#message').value.trim();
  if (name.length < 2) { feedback.textContent = 'Please enter your name (at least 2 characters).'; $('#name').focus(); return; }
  if (!isValidEmail(email)) { feedback.textContent = 'Please enter a valid email address.'; $('#email').focus(); return; }
  if (message.length < 10) { feedback.textContent = 'Your message should be at least 10 characters.'; $('#message').focus(); return; }
  feedback.textContent = `Thanks, ${name}! Your message is ready. (Demo form — no message was sent.)`;
  form.reset();
});
