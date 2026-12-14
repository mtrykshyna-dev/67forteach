function showSlide(slides, dots, index) {
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.toggle('active', i === index);
    }
    if (dots) {
        for (let i = 0; i < dots.length; i++) {
            dots[i].classList.toggle('active', i === index);
        }
    }
}

function activeIndex(slides) {
    for (let i = 0; i < slides.length; i++) {
        if (slides[i].classList.contains('active')) return i;
    }
    return 0;
}

const slider = document.querySelector('.slider');

if (slider) {
    const slides = slider.querySelectorAll('.slide');
    const dotsBox = document.createElement('div');
    dotsBox.className = 'slider-dots';
    for (let i = 0; i < slides.length; i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Слайд ' + (i + 1));
        dot.addEventListener('click', function () {
            showSlide(slides, dots, i);
        });
        dotsBox.appendChild(dot);
    }
    slider.after(dotsBox);
    const dots = dotsBox.querySelectorAll('button');
    showSlide(slides, dots, activeIndex(slides));

    function nextSlide() {
        const next = (activeIndex(slides) + 1) % slides.length;
        showSlide(slides, dots, next);
    }

    slider.addEventListener('click', function (e) {
        e.preventDefault();
        nextSlide();
    });

    let paused = false;
    slider.addEventListener('mouseenter', function () { paused = true; });
    slider.addEventListener('mouseleave', function () { paused = false; });
    setInterval(function () {
        if (!paused) nextSlide();
    }, 5000);
}

const hero = document.querySelector('.section_1');

if (hero) {
    const heroSlides = hero.querySelectorAll('.hero-slide');
    if (heroSlides.length > 1) {
        setInterval(function () {
            const next = (activeIndex(heroSlides) + 1) % heroSlides.length;
            showSlide(heroSlides, null, next);
        }, 6000);
    }
}
