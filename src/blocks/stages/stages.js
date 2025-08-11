import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import { Pagination } from 'swiper/modules';

(() => {
    const container = document.querySelector('.stages__items');
    const wrapper = container.querySelector('.swiper-wrapper');

    const originalItems = Array.from(wrapper.querySelectorAll('.stages-item'));

    const stagesSwiper = new Swiper(container, {
        modules: [Navigation, Pagination],
        slidesPerView: 1,
        spaceBetween: 20,
        breakpoints: {
            780: {
                enabled: false,
            },
        },

        pagination: {
            el: container.querySelector('.stages__pagination'),
            clickable: true,
        },

        navigation: {
            nextEl: container.querySelector('.navigation-button_next'),
            prevEl: container.querySelector('.navigation-button_prev'),
        },
    });

    originalItems.forEach(item => {
        const text = item.querySelector('.stages-item__text');
        if (text.textContent.length >= 120) {
            item.classList.add('stages-item_big');
        }
    });

    const setGroupSlides = () => {
        wrapper.innerHTML = '';
        for (let i = 0; i < originalItems.length; i++) {
            const item = originalItems[i];
            if (!item.classList.contains('stages-item_big') &&
                originalItems[i + 1] &&
                !originalItems[i + 1].classList.contains('stages-item_big')) {

                const slideContainer = document.createElement('div');
                slideContainer.className = 'swiper-slide stages__slide';
                slideContainer.appendChild(item);
                slideContainer.appendChild(originalItems[i + 1]);
                wrapper.appendChild(slideContainer);

                i++;
            } else {
                const slideContainer = document.createElement('div');
                slideContainer.className = 'swiper-slide stages__slide';
                slideContainer.appendChild(item);
                wrapper.appendChild(slideContainer);
            }
        }
        stagesSwiper.update();
    };

    const resetSlides = () => {
        wrapper.innerHTML = '';
        originalItems.forEach(item => wrapper.appendChild(item));
        stagesSwiper.update();
    };

    const updateSlides = () => {
        if (window.matchMedia('(min-width: 780px)').matches) {
            resetSlides();
        } else {
            setGroupSlides();
        }
    };

    updateSlides();

    window.matchMedia('(min-width: 780px)').addEventListener('change', updateSlides);
})();
