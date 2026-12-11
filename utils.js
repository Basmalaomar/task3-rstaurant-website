export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
export const isValidEmail = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
