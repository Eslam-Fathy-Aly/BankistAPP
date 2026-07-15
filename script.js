'use strict';

///////////////////////////////////////

/// selecting elements

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');
const btnScrollTo = document.querySelector('.btn--scroll-to');
const sec1 = document.querySelector('#section--1');
const tabs = document.querySelectorAll('.operations__tab');
const tabContainer = document.querySelector('.operations__tab-container');
const operationsContent = document.querySelectorAll('.operations__content');
const nav = document.querySelector('.nav');
const navLink = document.querySelectorAll('.nav__link');
const logo = document.querySelector('#logo');
const header = document.querySelector('.header');
const allSections = document.querySelectorAll('.section');
const allImages = document.querySelectorAll('img[data-src]');
const slider = document.querySelector('.slider');
const allSlides = document.querySelectorAll('.slide');
const btnRight = document.querySelector('.slider__btn--right');
const btnLeft = document.querySelector('.slider__btn--left');
const dotContainer = document.querySelector('.dots');
// // functions
// // Modal window

const openModal = function () {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

// /// event handlers
// modal window
btnsOpenModal.forEach(button => button.addEventListener('click', openModal));

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

// //
// //
// creating our slider dots
const createDots = function () {
  allSlides.forEach(function (_, i) {
    dotContainer.insertAdjacentHTML(
      'beforeend',
      `<button class="dots__dot" data-slide="${i}"></button>`,
    );
  });
};

createDots();
// evenHandlers

// learnMoreButtonScrooling
btnScrollTo.addEventListener('click', function (e) {
  e.preventDefault();
  sec1.scrollIntoView({
    behavior: 'smooth',
  });
});
/// scrollOfNavLinks
nav.addEventListener('click', e => {
  e.preventDefault();
  if (
    e.target.classList.contains('nav__link') &&
    !e.target.classList.contains('btn--show-modal')
  ) {
    const ID = e.target.getAttribute('href');
    console.log(ID);
    document.querySelector(ID).scrollIntoView({ behavior: 'smooth' });
  }
});

/// taped components
tabContainer.addEventListener('click', function (e) {
  const button = e.target.closest('.operations__tab');

  if (!button) return;

  // remove active class
  tabs.forEach(tab => tab.classList.remove('operations__tab--active'));
  operationsContent.forEach(tab =>
    tab.classList.remove('operations__content--active'),
  );
  // adding active list
  button.classList.add('operations__tab--active');
  document
    .querySelector(`.operations__content--${button.dataset.tab}`)
    .classList.add('operations__content--active');
});
const handleHover = function (e) {
  if (e.target.classList.contains('nav__link')) {
    const silbining = e.target.closest('.nav').querySelectorAll('.nav__link');
    silbining.forEach(sib => {
      if (e.target !== sib) {
        sib.style.opacity = this;
        logo.style.opacity = this;
      }
    });
  }
};
//Menu fade animation
nav.addEventListener('mouseover', handleHover.bind(0.5));
nav.addEventListener('mouseout', handleHover.bind(1));

/// sticky navigation
const navOptions = {
  root: null,
  threshold: 0,
  rootMargin: `-${nav.getBoundingClientRect().height}px`,
};
const navFunction = function (entries) {
  const [entry] = entries;
  if (!entry.isIntersecting) nav.classList.add('sticky');
  else {
    nav.classList.remove('sticky');
  }
};
const navObserver = new IntersectionObserver(navFunction, navOptions);
navObserver.observe(header);

// reveal section
const sectionsObserverFunction = function (entries) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.remove('section--hidden');
    sectionsObserver.unobserve(entry.target);
  });
};
const sectionObserverOptions = {
  root: null,
  threshold: 0.2,
};
const sectionsObserver = new IntersectionObserver(
  sectionsObserverFunction,
  sectionObserverOptions,
);
allSections.forEach(sec => {
  sec.classList.add('section--hidden');
  sectionsObserver.observe(sec);
});
// Lazy loading images
const imageObserverFunction = function (entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.src = entry.target.dataset.src;
    entry.target.addEventListener('load', function () {
      entry.target.classList.remove('lazy-img');
    });

    observer.unobserve(entry.target);
  });
};
const imageObserverOptions = {
  root: null,
  threshold: 0,
  rootMargin: '200px',
};
const imageObserver = new IntersectionObserver(
  imageObserverFunction,
  imageObserverOptions,
);
allImages.forEach(image => {
  imageObserver.observe(image);
});
// Slider
let currentSlide = 0;

const goToSlide = function (slide) {
  allSlides.forEach((slide, i) => {
    slide.style.transform = `translateX(${(i - currentSlide) * 100}%)`;
  });
};
goToSlide(0);

const previousSlide = function () {
  currentSlide--;

  if (currentSlide < 0) {
    currentSlide = 2;
  }
  goToSlide(currentSlide);

};
const nextSlide = function () {
  currentSlide++;

  if (currentSlide > allSlides.length - 1) {
    currentSlide = 0;
  }
  goToSlide(currentSlide);
};
btnLeft.addEventListener('click', previousSlide);
btnRight.addEventListener('click', nextSlide);

/// add small dots
dotContainer.addEventListener('click', e => {
  // remove active

  document
    .querySelectorAll('.dots__dot--active')
    .forEach(dot => dot.classList.remove('dots__dot--active'));
  if (!e.target.dataset.slide) return;
  //addActive
  e.target.classList.add('dots__dot--active');
  console.log(e.target.dataset.slide);
  currentSlide = e.target.dataset.slide;

  goToSlide(currentSlide);
});
const CreatActiveDot = function(){
  
}
/// ///// ///// ///// ///// ///// ///// ///// ///// ///// /////
//
///// ///// ///// ///// ///// /////
//////// ///// /////
/////
///// ///// /////
// /////
//// /////
// lectures

// Selecting, Creating, and Deleting Elements

// // Selecting elements
// console.log(document.documentElement);
// console.log(document.head);
// console.log(document.body);

// const header = document.querySelector('.header');
// const allSections = document.querySelectorAll('.section');
// console.log(allSections);

// document.getElementById('section--1');
// const allButtons = document.getElementsByTagName('button');
// console.log(allButtons);

// console.log(document.getElementsByClassName('btn'));

// // Creating and inserting elements
// const message = document.createElement('div');
// message.classList.add('cookie-message');
// message.textContent = 'We use cookied for improved functionality and analytics.';
// message.innerHTML =
//   'We use cookied for improved functionality and analytics. <button class="btn btn--close-cookie">Got it!</button>';

// header.prepend(message);
// header.append(message);
// header.append(message.cloneNode(true));

// header.before(message);
// header.after(message);

// // Delete elements
// document
//   .querySelector('.btn--close-cookie')
//   .addEventListener('click', function () {
//     // message.remove();
//     message.parentElement.removeChild(message); // old way
//   });

// //////////////////////////////////////////////
//////////////////
//////////////////////

///////////////
// // Styles, Attributes and Classes

// // Styles
// message.style.backgroundColor = '#37383d';
// message.style.width = '120%';

// console.log(getComputedStyle(message).height);

// message.style.height =
//   Number.parseFloat(getComputedStyle(message).height, 10) + 30 + 'px';
//   console.log(getComputedStyle(message).height);

// document.documentElement.style.setProperty('--color-primary', 'orangered');

// // Attributes
// const logo = document.querySelector('.nav__logo');
// console.log(logo.alt);
// console.log(logo.className);

// logo.alt = 'Beautiful minimalist logo';
// // تقدر تجيب اي خاصيه طالما هي من خواص العنصر الاساسيه اللي انت اختارته
// زي src in image
// // // Non-standard
// // console.log(logo.designer);
// console.log(logo.getAttribute('designer'));
// // logo.setAttribute('company', 'Bankist');

// console.log(logo.src);
// console.log(logo.getAttribute('src'));

// const link = document.querySelector('.nav__link--btn');
// console.log(link.href);
// console.log(link.getAttribute('href'));

// // Data attributes
// console.log(logo.dataset.versionNumber);

// // Classes
// logo.classList.add('c', 'j');
// logo.classList.remove('c', 'j');
// logo.classList.toggle('c');
// logo.classList.contains('c'); // not includes

// // Don't use
// logo.clasName = 'jonas';
////////////////////
//////////////////
//////////////////////

//////////////////////
//////////////////
//////////////////////

//
/// ai challengee\
// const body = document.body;
// console.log(body);
// const btns = document.getElementsByClassName('action-btn');
// console.log(btns);
// const banner = document.createElement('div');
// body.append(banner);
// banner.style.backgroundColor = '#e74c3c';
// banner.classList.add('alert-banner');
// banner.innerHTML = `warning message text     <button class="btn--close-alert">Settings</button>
// `;

// console.log(getComputedStyle(banner).padding);
// banner.style.padding =
//   Number.parseFloat(getComputedStyle(banner).padding) + 20 + 'px';

// console.log(banner.style.padding);
// document.documentElement.style.setProperty('--color-primary', '#2ecc71');
// const headr = document.querySelector('.dashboard-header');
// headr.before(banner);
// const img = document.querySelector('.app-logo');
// console.log(img.src);
// console.log(img.getAttribute('src'));
// console.log(img.getAttribute('serial'));
// img.setAttribute('status', 'active');
// console.log(img.dataset.appVersion);
// ///////////////////////////////////////
// ///////////////////////////////////////
// ///////////////////////////////////////

// Types of Events and Event Handlers
// const h1 = document.querySelector('h1');

// const alertH1 = function (e) {
//   alert('addEventListener: Great! You are reading the heading :D');
// };

// h1.addEventListener('mouseenter', alertH1);

// setTimeout(() => h1.removeEventListener('mouseenter', alertH1), 3000);

// // h1.onmouseenter = function (e) {
// //   alert('onmouseenter: Great! You are reading the heading :D');
// // };

// ///////////////////////////////////////
// ///////////////////////////////////////
// ///////////////////////////////////////

// ///////////////////////////////////////
// // Event Propagation in Practice
// const randomInt = (min, max) =>
//   Math.floor(Math.random() * (max - min + 1) + min);
// const randomColor = () =>
//   `rgb(${randomInt(0, 255)},${randomInt(0, 255)},${randomInt(0, 255)})`;

// document.querySelector('.nav__link').addEventListener('click', function (e) {
//   this.style.backgroundColor = randomColor();
//   console.log('LINK', e.target, e.currentTarget);
//   console.log(e.currentTarget === this);

//   // Stop propagation
//   // e.stopPropagation();
// });

// document.querySelector('.nav__links').addEventListener('click', function (e) {
//   this.style.backgroundColor = randomColor();
//   console.log('CONTAINER', e.target, e.currentTarget);
// });

// document.querySelector('.nav').addEventListener('click', function (e) {
//   this.style.backgroundColor = randomColor();
//   console.log('NAV', e.target, e.currentTarget);
// });

/////////////////////////////////////// ai challenge
// const randomInt = (min, max) => {
//   const random = Math.trunc(Math.random() * (max - min + 1) + min);
//   return random;
// };
// const randomColor = function () {
//   const randColor = `rgb(${randomInt(0, 255)},${randomInt(0, 255)},${randomInt(0, 255)})`;
//   return randColor;
// };
// console.log(randomColor());
// const dashboard = document.querySelector('.dashboard__title');
// console.log(dashboard);
// const highlightTitle = function () {
//   this.style.backgroundColor = randomColor();
// };
// dashboard.addEventListener('mouseover', highlightTitle);
// setTimeout(() => {
//   dashboard.removeEventListener('mouseover', highlightTitle);
// }, 5000);
// document.querySelector('.notification-list').addEventListener(
//   'click',
//   function (e) {
//     this.style.backgroundColor = randomColor();
//     console.log('LIST WRAPPER BUBBLED', e.target, e.currentTarget);
//   },

// );
// document.querySelector('.notification-item').addEventListener(
//   'click',
//   function (e) {
//     this.style.backgroundColor = randomColor();
//     console.log('LIST WRAPPER BUBBLED', e.target, e.currentTarget);
//   },

// );

///DOM Traversing

// const h1 = document.querySelector('h1');

// // Going downwards: child
// console.log(h1.querySelectorAll('.highlight'));
// console.log(h1.childNodes);
// console.log(h1.children);
// h1.firstElementChild.style.color = 'white';
// h1.lastElementChild.style.color = 'orangered';

// // Going upwards: parents
// console.log(h1.parentNode);
// console.log(h1.parentElement);

// h1.closest('.header').style.background = 'var(--gradient-secondary)';

// h1.closest('h1').style.background = 'var(--gradient-primary)';

// // Going sideways: siblings
// console.log(h1.previousElementSibling);
// console.log(h1.nextElementSibling);

// console.log(h1.previousSibling);
// console.log(h1.nextSibling);

// console.log(h1.parentElement.children);
// [...h1.parentElement.children].forEach(function (el) {
//   if (el !== h1) el.style.transform = 'scale(0.5)';
// });

// ///////////////////////////////////////
// //
// ///////////////////////////////////////
// // Sticky navigation
// const initialCoords = section1.getBoundingClientRect();
// console.log(initialCoords);

// window.addEventListener('scroll', function () {
//   console.log(window.scrollY);

//   if (window.scrollY > initialCoords.top) nav.classList.add('sticky');
//   else nav.classList.remove('sticky');
// });

// ///////////////////////////////////////
// // Sticky navigation: Intersection Observer API

// const obsCallback = function (entries, observer) {
//   entries.forEach(entry => {
//     console.log(entry);
//   });
// };

// const obsOptions = {
//   root: null,
//   threshold: [0, 0.2],
// };

// const observer = new IntersectionObserver(obsCallback, obsOptions);
// observer.observe(section1);
// ai challenge
// const tabContainers = document.querySelector('.operations__tab-container');
// const childrenTabContainer = tabContainer.children;
// console.log(childrenTabContainer);
// tabContainer.firstElementChild.style.backgroundColor = 'red';
// tabContainer.lastElementChild.style.backgroundColor = 'blue';
// const logoFooter = document.querySelector('.footer__logo');
// console.log(logoFooter);
// const footer = logoFooter.closest('.footer');
// footer.style.backgroundColor = '#333333';
// const sec2 = document.querySelector('#section--2');
// const sibling = sec2.previousElementSibling;
// sibling.style.opacity = 0.5;
// const sibling2 = sec2.nextElementSibling;
// sibling2.style.opacity = 0.2;
// const navs = document.querySelector('.nav');
// navs.addEventListener('click', e => {
//   console.log(e.currentTarget);
//   const sibli = e.target.closest('.nav').querySelectorAll('.nav__link');
//   console.log(sibli);
//   sibli.forEach(sib => {
//     if (sib !== e.target) {
//       sib.style.transform = 'scale(0.8)';
//     } else {
//       sib.style.transform = 'scale(1)';
//     }
//   });
// });
// Intersection Observer
// const footer = document.querySelector('.footer');
// const footerOptions = {
//   root: null,
//   threshold: 0,
// };
// const footerFuncObs = function (entries) {
//   const [entry] = entries;
//   if (!entry.isIntersecting) return;
//   else {
//     console.log('The user has reached the end of the page!');
//   }
// };
// const footerObs = new IntersectionObserver(footerFuncObs, footerOptions);
// footerObs.observe(footer);
