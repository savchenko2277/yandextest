import Swiper from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

(() => {

    const container = document.querySelector('.team__container');
    const teamTop = container.querySelector('.team__top');

    const teamSwiper = new Swiper('.team__items', {
        modules: [Navigation, Pagination, Autoplay],
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 4000,
        },
        navigation: {
            nextEl: container.querySelector('.navigation-button_next'),
            prevEl: container.querySelector('.navigation-button_prev'),
        },
        breakpoints: {
            780: {
                slidesPerView: 2,
            },
            1100: {
                slidesPerView: 3,
            },
        },
    });

    const setPagination = () => {
        const pagination = container.querySelector('.team__pagination');
        const current = teamSwiper.realIndex + 1;
        const total = teamSwiper.slides.length;
        pagination.innerHTML = `<b>${current}</b>/${total}`;
    };

    teamSwiper.on('slideChange', () => {
        setPagination();
    });

    window.addEventListener('resize', () => {
        setControlPosition();
    });

    const setControlPosition = () => {
        const teamControl = container.querySelector('.team__control');
        if (window.matchMedia('(max-width: 640px)').matches) {
            container.appendChild(teamControl);
        } else {
            teamTop.appendChild(container.querySelector('.team__control'));
        }
    }

    setControlPosition();

})();
