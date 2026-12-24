document.addEventListener('DOMContentLoaded', function () {
    // Scroll reveal animations
    if (window.AOS) {
        AOS.init({ duration: 850, easing: 'ease-out-cubic', once: true, offset: 65,
            disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches });
    }

    // Keep the existing site's mobile navigation behaviour.
    const menuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', function () {
            const open = mobileMenu.classList.toggle('active');
            menuButton.setAttribute('aria-expanded', String(open));
            menuButton.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
            menuButton.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
        });
        mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            menuButton.setAttribute('aria-expanded', 'false');
            menuButton.setAttribute('aria-label', 'Open navigation menu');
            menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
        }));
    }

    // Gallery category filters
    const filters = document.querySelectorAll('.pr-filter button');
    const galleryItems = Array.from(document.querySelectorAll('.pr-gallery-item'));
    filters.forEach(button => button.addEventListener('click', () => {
        filters.forEach(filter => filter.classList.remove('is-active'));
        button.classList.add('is-active');
        const category = button.dataset.filter;
        galleryItems.forEach(item => {
            item.hidden = category !== 'all' && item.dataset.category !== category;
        });
    }));

    // Full-screen image viewer with next/previous, Escape and liquid-glass close hover.
    const lightbox = document.getElementById('pr-lightbox');
    if (lightbox) {
        const image = lightbox.querySelector('img');
        const closeButton = lightbox.querySelector('.pr-lightbox-close');
        const previousButton = lightbox.querySelector('.pr-lightbox-prev');
        const nextButton = lightbox.querySelector('.pr-lightbox-next');
        const counter = lightbox.querySelector('.pr-lightbox-count');
        let visibleItems = [];
        let currentIndex = 0;
        let previousFocus = null;

        function showImage(index) {
            if (!visibleItems.length) return;
            currentIndex = (index + visibleItems.length) % visibleItems.length;
            const item = visibleItems[currentIndex];
            image.src = item.dataset.full;
            image.alt = item.querySelector('img').alt;
            counter.textContent = (currentIndex + 1) + ' / ' + visibleItems.length;
        }
        function openLightbox(item) {
            visibleItems = galleryItems.filter(element => !element.hidden);
            currentIndex = visibleItems.indexOf(item);
            previousFocus = document.activeElement;
            showImage(currentIndex);
            lightbox.classList.add('is-open');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            closeButton.focus();
        }
        function closeLightbox() {
            lightbox.classList.remove('is-open');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            image.src = '';
            if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
        }
        galleryItems.forEach(item => item.addEventListener('click', () => openLightbox(item)));
        closeButton.addEventListener('click', closeLightbox);
        previousButton.addEventListener('click', () => showImage(currentIndex - 1));
        nextButton.addEventListener('click', () => showImage(currentIndex + 1));
        lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
        document.addEventListener('keydown', event => {
            if (!lightbox.classList.contains('is-open')) return;
            if (event.key === 'Escape') closeLightbox();
            if (event.key === 'ArrowRight') showImage(currentIndex + 1);
            if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
        });
    }

    // Automatic copyright year
    const year = document.getElementById('current-year');
    if (year) year.textContent = new Date().getFullYear();
});
