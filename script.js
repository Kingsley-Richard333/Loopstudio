
document.addEventListener('DOMContentLoaded', function () {
  var hamburger = document.querySelector('.hamburger');
  var top2 = document.querySelector('.top2');

  if (!hamburger || !top2) return;

  hamburger.addEventListener('click', function (e) {
    var isActive = hamburger.classList.toggle('active');
    top2.classList.toggle('active', isActive);
    hamburger.setAttribute('aria-expanded', isActive ? 'true' : 'false');
  });


  document.addEventListener('click', function (e) {
    if (!hamburger.classList.contains('active')) return;
    var target = e.target;
    if (!hamburger.contains(target) && !top2.contains(target)) {
      hamburger.classList.remove('active');
      top2.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
});

// Move the "See all" button after the .menu element on small screens (<=768px)
function moveSeeAllButton() {
  var btn = document.querySelector('.btn');
  var menu = document.querySelector('.menu');
  var create = document.querySelector('.create');
  if (!btn || !menu || !create) return;

  if (window.innerWidth <= 768) {
    // place the button after the menu if it's not already there
    if (btn.parentElement !== menu.parentElement || menu.nextElementSibling !== btn) {
      menu.insertAdjacentElement('afterend', btn);
    }
  } else {
    // move the button back into the .create container (append as last child)
    if (btn.parentElement !== create) {
      create.appendChild(btn);
    }
  }
}

// run on load and on resize (debounced)
document.addEventListener('DOMContentLoaded', moveSeeAllButton);
var _resizeTimer = null;
window.addEventListener('resize', function () {
  clearTimeout(_resizeTimer);
  _resizeTimer = setTimeout(moveSeeAllButton, 120);
});

// Theme toggle
document.addEventListener('DOMContentLoaded', function () {
  var themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      document.body.classList.toggle('dark');
    });
  }
});

