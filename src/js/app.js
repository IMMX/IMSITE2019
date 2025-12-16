import Swiper from 'swiper/bundle';
import 'swiper/css/bundle';
import '../css/styles.css';
import '../css/projects.css';

// Initialize Vertical Swiper (Project Navigation)
const swiperV = new Swiper('.mySwiperV', {
    direction: 'vertical',
    spaceBetween: 50,
    keyboard: {
        enabled: true,
        onlyInViewport: false,
    },
    mousewheel: true,
    pagination: {
        el: '.swiper-pagination-v',
        clickable: true,
    },
    nested: true,
    hashNavigation: {
        watchState: true,
    },
    on: {
        slideChangeTransitionStart: function () {
            // Remove 'active' class manually if needed for specialized css triggers
            // But Swiper handles .swiper-slide-active.
            // We can add custom logic here if we need to reset internal elements
            const activeSlide = this.slides[this.activeIndex];
            const prevSlide = this.slides[this.previousIndex];

            // Example: trigger a 'leave' animation manually if CSS isn't enough
        }
    }
});

// Initialize Horizontal Swipers (Nested Slides)
const swiperH = new Swiper('.mySwiperH', {
    direction: 'horizontal',
    spaceBetween: 0,
    nested: true,
    keyboard: {
        enabled: true,
        onlyInViewport: false,
    },
    pagination: {
        el: '.swiper-pagination-h',
        clickable: true,
    },
});

// Loading Animation Simulation (Remove legacy loader)
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Menu Toggle Logic could go here
const logo = document.getElementById('logo');
const menu = document.getElementById('menu');
/*
logo.addEventListener('mouseenter', () => {
    menu.style.opacity = '1';
});
*/

console.log('App Initialized');
