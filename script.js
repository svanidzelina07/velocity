// VELOCITY — interactions and motion
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(opened));
    menuButton.textContent = opened ? '✕' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  }));
}

// Scroll reveal: elements enter smoothly as they become visible.
const revealTargets = document.querySelectorAll('.reveal, .car-card, .bike-card, .principles > div');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealTargets.forEach(el => {
  if (!el.classList.contains('reveal')) el.classList.add('reveal');
  revealObserver.observe(el);
});

// Hero image carousel inspired by the supplied McLaren reference page.

// HERO IMAGE CAROUSEL — LOCAL PHOTOS

const hero = document.getElementById('heroBg');
const heroNumber = document.getElementById('heroNumber');

if (hero && heroNumber) {

  const slides = [
    'assets/slide1.jpg',
    'assets/slide2.jpg',
    'assets/slide3.jpg',
    'assets/slide4.jpg'
  ];

  let current = 0;

  const showSlide = next => {
    current = (next + slides.length) % slides.length;

    hero.style.opacity = '0.35';

    window.setTimeout(() => {
      hero.style.backgroundImage = `url("${slides[current]}")`;
      hero.style.opacity = '1';
      heroNumber.textContent = `0${current + 1}`;
    }, 220);
  };

  document.getElementById('prevHero')?.addEventListener('click', () => {
    showSlide(current - 1);
  });

  document.getElementById('nextHero')?.addEventListener('click', () => {
    showSlide(current + 1);
  });

  // Автоматична зміна фотографій кожні 7 секунд
  window.setInterval(() => {
    showSlide(current + 1);
  }, 7000);
}


// Demo contact form: validate locally and show a clear confirmation.
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const status = document.getElementById('formStatus');
    status.textContent = 'Дякую! Форма працює в демонстраційному режимі — серверне надсилання не підключене.';
    status.classList.add('success');
    form.reset();
  });
}

// AUDI FEATURE — SLOW CINEMATIC VIDEO

const audiVideo = document.querySelector('.feature-video');

if (audiVideo) {
    audiVideo.playbackRate = 0.75;

    audiVideo.addEventListener('loadedmetadata', () => {
        audiVideo.playbackRate = 0.75;
    });
}
// VELOCITY — CUSTOM GLASS DROPDOWN

document.querySelectorAll('.custom-dropdown').forEach(dropdown => {

    const trigger = dropdown.querySelector('.dropdown-trigger');
    const menu = dropdown.querySelector('.dropdown-menu');
    const valueText = dropdown.querySelector('.dropdown-value');
    const nativeSelect = dropdown.querySelector('.topic-native');
    const options = [...dropdown.querySelectorAll('.dropdown-option')];

    if (!trigger || !menu || !nativeSelect) return;

    const openMenu = (focusLast = false) => {
        dropdown.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');

        const selectedIndex = options.findIndex(
            option => option.dataset.value === nativeSelect.value
        );

        const targetIndex = focusLast
            ? options.length - 1
            : Math.max(selectedIndex, 0);

        options[targetIndex]?.focus();
    };

    const closeMenu = (returnFocus = false) => {
        dropdown.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');

        if (returnFocus) trigger.focus();
    };

    const selectOption = option => {
        const value = option.dataset.value;

        nativeSelect.value = value;
        valueText.textContent = value;

        options.forEach(item => {
            const selected = item === option;

            item.classList.toggle('selected', selected);
            item.setAttribute('aria-selected', String(selected));
        });

        nativeSelect.dispatchEvent(
            new Event('change', { bubbles: true })
        );

        closeMenu(true);
    };

    trigger.addEventListener('click', () => {
        if (dropdown.classList.contains('open')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    options.forEach((option, index) => {

        option.addEventListener('click', () => {
            selectOption(option);
        });

        option.addEventListener('keydown', event => {

            if (event.key === 'ArrowDown') {
                event.preventDefault();
                options[(index + 1) % options.length].focus();
            }

            if (event.key === 'ArrowUp') {
                event.preventDefault();
                options[(index - 1 + options.length) % options.length].focus();
            }

            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                selectOption(option);
            }

            if (event.key === 'Escape') {
                event.preventDefault();
                closeMenu(true);
            }

            if (event.key === 'Tab') {
                closeMenu();
            }
        });
    });

    trigger.addEventListener('keydown', event => {

        if (event.key === 'ArrowDown') {
            event.preventDefault();
            openMenu();
        }

        if (event.key === 'ArrowUp') {
            event.preventDefault();
            openMenu(true);
        }

        if (event.key === 'Escape') {
            closeMenu();
        }
    });

    document.addEventListener('click', event => {
        if (!dropdown.contains(event.target)) {
            closeMenu();
        }
    });

    // Повернення початкового значення після form.reset()
    const form = dropdown.closest('form');

    form?.addEventListener('reset', () => {
        setTimeout(() => {
            const selected = options.find(
                option => option.dataset.value === nativeSelect.value
            );

            if (selected) {
                valueText.textContent = selected.dataset.value;

                options.forEach(option => {
                    const active = option === selected;
                    option.classList.toggle('selected', active);
                    option.setAttribute('aria-selected', String(active));
                });
            }

            closeMenu();
        }, 0);
    });

});