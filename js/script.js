'use strict';

// 스크롤시 헤더 영역 스타일 변경
const header = document.querySelector('.header');
const headerHeight = header.getBoundingClientRect().height;
document.addEventListener('scroll', () => {
  if (window.scrollY > headerHeight) {
    header.classList.add('header--dark');
  } else {
    header.classList.remove('header--dark');
  }
});

// 스크롤시 화살표 아이콘 on/off
const arrowUp = document.querySelector('.arrow-up');
const intro = document.querySelector('#intro');
const introHeight = intro.offsetHeight;
document.addEventListener('scroll', () => {
  if (window.scrollY > introHeight / 2) {
    arrowUp.classList.add('show');
  } else {
    arrowUp.classList.remove('show');
  }
});

// navbar 토글버튼 클릭
const navbarMenu = document.querySelector('.header__menu');
const navbarToggle = document.querySelector('.header__toggle');
navbarToggle.addEventListener('click', (e) => {
  navbarMenu.classList.toggle('open');
});
navbarMenu.addEventListener('click', (e) => {
  navbarMenu.classList.remove('open');
});
