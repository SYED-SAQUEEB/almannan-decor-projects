// 1. Common Selectors
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];


// 2. Mobile Navigation
const btn = $('#mobile-menu-button');
const menu = $('#mobile-menu');

function setMenu(open) {
    menu.classList.toggle('is-open', open);

    btn.setAttribute('aria-expanded', open);
    btn.setAttribute(
        'aria-label',
        open ? 'Close navigation menu' : 'Open navigation menu'
    );

    btn.innerHTML = `<i class="fa-solid ${open ? 'fa-xmark' : 'fa-bars'}"></i>`;
}

btn.onclick = () => {
    setMenu(!menu.classList.contains('is-open'));
};

$$('#mobile-menu a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
});


// 3. Image Backup System
const backup = [
    '1600210492486-724fe5c67fb0',
    '1600607687939-ce8a6c25118c',
    '1600607687920-4e2a09cf159d',
    '1600566753086-00f18fb6b3ea'
];

$$('main img').forEach((img, index) => {

    const fixImage = () => {
        img.onerror = null;

        img.src = `https://images.unsplash.com/photo-${backup[index % 4]}?auto=format&fit=crop&w=1000&q=80`;
    };

    img.onerror = fixImage;

    if (img.complete && !img.naturalWidth) {
        fixImage();
    }
});


// 4. Project Gallery & Category Filters
const items = $$('.pr-gallery-item');
const filterButtons = $$('.pr-filter button');

filterButtons.forEach((button) => {

    button.onclick = () => {

        filterButtons.forEach((item) => {
            item.classList.toggle('is-active', item === button);
        });

        items.forEach((item) => {

            const category = button.dataset.filter;
            const itemCategory = item.dataset.category;

            item.hidden = category !== 'all' && itemCategory !== category;

        });

    };

});


// 5. Lightbox Setup
const box = $('#pr-lightbox');
const big = box.querySelector('img');

let list = [];
let n = 0;
let last;


// 6. Show Gallery Image
function show(index) {

    n = (index + list.length) % list.length;

    const img = list[n].querySelector('img');

    big.src = img.currentSrc || img.src;
    big.alt = img.alt;

    box.querySelector('.pr-lightbox-count').textContent =
        `${n + 1} / ${list.length}`;

}


// 7. Close Lightbox
function close() {

    box.classList.remove('is-open');
    box.setAttribute('aria-hidden', 'true');

    document.body.style.overflow = '';

    if (last) {
        last.focus();
    }

}


// 8. Open Lightbox
items.forEach((item) => {

    item.onclick = () => {

        last = item;

        list = items.filter((image) => !image.hidden);

        show(list.indexOf(item));

        box.classList.add('is-open');
        box.setAttribute('aria-hidden', 'false');

        document.body.style.overflow = 'hidden';

        box.querySelector('button').focus();

    };

});


// 9. Lightbox Navigation Buttons
$('.pr-lightbox-close').onclick = close;

$('.pr-lightbox-prev').onclick = () => show(n - 1);

$('.pr-lightbox-next').onclick = () => show(n + 1);


// 10. Close Lightbox on Background Click
box.onclick = (event) => {

    if (event.target === box) {
        close();
    }

};


// 11. Keyboard Controls
addEventListener('keydown', (event) => {

    if (event.key === 'Escape') {

        setMenu(false);

        if (box.classList.contains('is-open')) {
            close();
        }

    }

    if (box.classList.contains('is-open')) {

        if (event.key === 'ArrowLeft') {
            show(n - 1);
        }

        if (event.key === 'ArrowRight') {
            show(n + 1);
        }

    }

});


// 12. Dynamic Copyright Year
const year = $('#current-year');

if (year) {
    year.textContent = new Date().getFullYear();
}


// 13. AOS Scroll Animations
if (window.AOS) {

    AOS.init({
        once: true,
        duration: 700
    });

} else {

    $$('[data-aos]').forEach((element) => {
        element.removeAttribute('data-aos');
    });

}