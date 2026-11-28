// skills modal

const modals = document.querySelectorAll('.skills__modal');
const modalButtons = document.querySelectorAll('.skills__button');
const modalCloses = document.querySelectorAll('.skills__modal-close');

let activeModal = (modalClick) => {
    modals[modalClick].classList.add('active-modal');
};

modalButtons.forEach((button, i) => {
    button.addEventListener('click', () => {
        activeModal(i);
    });
});

modalCloses.forEach((modalClose) => {
    modalClose.addEventListener('click', () => {
        modals.forEach((modalRemove) => {
            modalRemove.classList.remove('active-modal')
        })
    })
})



// Swiper avis

const swiperTestimonial = new Swiper('.testimonial__swiper', {
    loop: true,
    spaceBetween: 32,
    grabCursor: true,

    pagination: {
        el: '.swiper-pagination',
        dynamicBullets: true,
        clickable: true,
    },

});

// Show Scroll Up

const scrollUp = () => {
    const scrollUp = document.getElementById('scroll-up')

    this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
        : scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)