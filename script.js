if (window.jQuery && window.jQuery.fn.slick) {
  window.jQuery('.carousel').slick({
    infinite: true,
    centerMode: true,
    prevArrow: '<img src="media/arrow_left.svg" class="prev-arrow" alt="Previous">',
    nextArrow: '<img src="media/arrow_right.svg" class="next-arrow" alt="Next">',
    slidesToShow: 3,
    slidesToScroll: 3
  });
}

document.addEventListener('DOMContentLoaded', function () {
  var carousel = document.querySelector('[data-carousel]');

  if (carousel) {
    var slides = carousel.querySelectorAll('.dish-carousel__slide');
    var dots = carousel.querySelectorAll('[data-carousel-dot]');
    var currentSlide = 0;
    function showSlide(index) {
      currentSlide = (index + slides.length) % slides.length;

      slides.forEach(function (slide, slideIndex) {
        slide.classList.toggle('is-active', slideIndex === currentSlide);
      });

      dots.forEach(function (dot, dotIndex) {
        dot.classList.toggle('is-active', dotIndex === currentSlide);
      });
    }

    carousel.querySelector('[data-carousel-prev]').addEventListener('click', function () {
      showSlide(currentSlide - 1);
    });

    carousel.querySelector('[data-carousel-next]').addEventListener('click', function () {
      showSlide(currentSlide + 1);
    });

    dots.forEach(function (dot, index) {
      dot.addEventListener('click', function () {
        showSlide(index);
      });
    });
  }

  var footer = document.querySelector('.footer');

  if (footer) {
    var topButton = document.createElement('button');
    topButton.className = 'footer__to-top';
    topButton.type = 'button';
    topButton.setAttribute('aria-label', 'Вернуться наверх страницы');
    topButton.textContent = '↑ Наверх';
    footer.querySelector('.footer__bottom').appendChild(topButton);

    topButton.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
