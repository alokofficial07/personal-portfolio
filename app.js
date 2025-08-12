<<<<<<< HEAD
// Safer app.js — null-checks and defensive code
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.querySelector('.header .nav-bar .nav-list .hamburger');
  const mobile_menu = document.querySelector('.header .nav-bar .nav-list ul');
  const menu_items = document.querySelectorAll('.header .nav-bar .nav-list ul li a');
  const header = document.querySelector('.header.container');

  if (hamburger && mobile_menu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobile_menu.classList.toggle('active');
    });
  }

  if (header) {
    document.addEventListener('scroll', () => {
      const scroll_position = window.scrollY || window.pageYOffset;
      if (scroll_position > 250) {
        header.style.backgroundColor = '#29323c';
      } else {
        header.style.backgroundColor = 'transparent';
      }
    });
  }

  if (menu_items && hamburger && mobile_menu) {
    menu_items.forEach((item) => {
      item.addEventListener('click', (e) => {
        // optional: prevent default if href="#"
        if (item.getAttribute('href') === '#') {
          e.preventDefault();
        }
        hamburger.classList.toggle('active');
        mobile_menu.classList.toggle('active');
      });
    });
  }
});
=======
// Safer app.js — null-checks and defensive code
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.querySelector('.header .nav-bar .nav-list .hamburger');
  const mobile_menu = document.querySelector('.header .nav-bar .nav-list ul');
  const menu_items = document.querySelectorAll('.header .nav-bar .nav-list ul li a');
  const header = document.querySelector('.header.container');

  if (hamburger && mobile_menu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobile_menu.classList.toggle('active');
    });
  }

  if (header) {
    document.addEventListener('scroll', () => {
      const scroll_position = window.scrollY || window.pageYOffset;
      if (scroll_position > 250) {
        header.style.backgroundColor = '#29323c';
      } else {
        header.style.backgroundColor = 'transparent';
      }
    });
  }

  if (menu_items && hamburger && mobile_menu) {
    menu_items.forEach((item) => {
      item.addEventListener('click', (e) => {
        // optional: prevent default if href="#"
        if (item.getAttribute('href') === '#') {
          e.preventDefault();
        }
        hamburger.classList.toggle('active');
        mobile_menu.classList.toggle('active');
      });
    });
  }
});
>>>>>>> master
