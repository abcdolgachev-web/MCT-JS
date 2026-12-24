/* HTML document is loaded. DOM is ready.
-------------------------------------------*/
$(function(){
    $('body').ihavecookies({
        title: 'Уведомление об использовании cookie',
        message: 'Для улучшения работы сайта, анализа посещаемости и предоставления релевантной информации мы применяем файлы cookie и иные идентификаторы. Продолжая просмотр страниц, вы подтверждаете свое согласие на их использование и обработку персональных данных в соответствии с Политикой конфиденциальности сайта.',
        delay: 600,
        link: '#privacy',
        onAccept: function(){},
        uncheckBoxes: true,
        acceptBtnLabel: 'Принять и продолжить',
        moreInfoLabel: 'Больше информации'
    });

    /* start typed element */
    //http://stackoverflow.com/questions/24874797/select-div-title-text-and-make-array-with-jquery
    var subElementArray = $.map($('.sub-element'), function(el) { return $(el).text(); });    
    $(".element").typed({
        strings: subElementArray,
        typeSpeed: 30,
        contentType: 'html',
        showCursor: false,
        loop: true,
        loopCount: true,
    });
    /* end typed element */

    /* Smooth scroll and Scroll spy (https://github.com/ChrisWojcik/single-page-nav)    
    ---------------------------------------------------------------------------------*/ 
    $('.templatemo-nav').singlePageNav({
        offset: $(".templatemo-nav").height(),
        filter: ':not(.external)',
        updateHash: false
    });

    if ($(window).scrollTop() >= 500) {        // If page is scrolled more than 50px
                $('#return-to-top').show();    // Fade in the arrow
            }
                // ===== Scroll to Top ==== 
      $(window).scroll(function() {
            if ($(this).scrollTop() >= 500) {        // If page is scrolled more than 50px
                $('#return-to-top').show();    // Fade in the arrow
            } else {
                $('#return-to-top').hide();   // Else fade out the arrow
            }
        });
        $('#return-to-top').click(function() {      // When arrow is clicked
            $('body,html').animate({
                scrollTop : 0                       // Scroll to top of body
            }, 500);
        });

    $('.topmenu > li > a.submenu-link').hover(function(){
        $('.navbar.sticky').toggleClass('nav_shadow');
    })

    $('.f-price-filter').on('click', function(){
        $('a.mainbut').removeClass('active');
        $('.f-price-filter').addClass('active');
    });

    $('.f-bash-filter').on('click', function(){
        $('a.mainbut').removeClass('active');
        $('.f-bash-filter').addClass('active');
    });

    $('.f-metr-filter').on('click', function(){
        $('a.mainbut').removeClass('active');
        $('.f-metr-filter').addClass('active');
    });

    /* start navigation top js */
    $(window).scroll(function(){
        if($(this).scrollTop()>58){
            $(".templatemo-nav").addClass("sticky");
            $(".submenu_over").addClass("sticky");
            $("body").addClass("sticky_nav");
        }
        else{
            $(".templatemo-nav").removeClass("sticky");
            $(".submenu_over").removeClass("sticky");
            $("body").removeClass("sticky_nav");
        }
    });
    
    /* Hide mobile menu after clicking on a link
    -----------------------------------------------*/
    $('.navbar-collapse a').click(function(){
        $(".navbar-collapse").collapse('hide');
    });
    /* end navigation top js */

    $('body').bind('touchstart', function() {});

    /* wow
    -----------------*/
    new WOW().init();
});

/* start preloader */
$(window).load(function(){
	$('.preloader').fadeOut(1000); // set duration in brackets    

    $('#portfolio-items .sort.def').click();
});
/* end preloader */

$('.filter').on('click', function(){
    $('#portfolio-items .sort.def').click();
})
/* Аренда */
$(function(){
    $('#portfolio-items').mixItUp({
        animation: {
            enable: false
        }
    });
});


$(document).ready(function() {
  
    var numItems = $('li.fancyTab').length;
		
	
			  if (numItems == 12){
					$("li.fancyTab").width('8.3%');
				}
			  if (numItems == 11){
					$("li.fancyTab").width('9%');
				}
			  if (numItems == 10){
					$("li.fancyTab").width('10%');
				}
			  if (numItems == 9){
					$("li.fancyTab").width('11.1%');
				}
			  if (numItems == 8){
					$("li.fancyTab").width('12.5%');
				}
			  if (numItems == 7){
					$("li.fancyTab").width('14.2%');
				}
			  if (numItems == 6){
					$("li.fancyTab").width('16.666666666666667%');
				}
			  if (numItems == 5){
					$("li.fancyTab").width('20%');
				}
			  if (numItems == 4){
					$("li.fancyTab").width('25%');
				}
			  if (numItems == 3){
					$("li.fancyTab").width('33.3%');
				}
			  if (numItems == 2){
					$("li.fancyTab").width('50%');
				}
	
		});

$(window).load(function() {

  $('.fancyTabs').each(function() {

    var highestBox = 0;
    $('.fancyTab a', this).each(function() {

      if ($(this).height() > highestBox)
        highestBox = $(this).height();
    });

    $('.fancyTab a', this).height(highestBox);

  });
});


/* Слайдер на главной */

(function( $ ) {

    //Function to animate slider captions 
	function doAnimations( elems ) {
		//Cache the animationend event in a variable
		var animEndEv = 'webkitAnimationEnd animationend';
		
		elems.each(function () {
			var $this = $(this),
				$animationType = $this.data('animation');
			$this.addClass($animationType).one(animEndEv, function () {
				$this.removeClass($animationType);
			});
		});
	}
	
	//Variables on page load 
	var $myCarousel = $('#carousel-example-generic'),
		$firstAnimatingElems = $myCarousel.find('.item:first').find("[data-animation ^= 'animated']");
		
	//Initialize carousel 
	$myCarousel.carousel();
	
	//Animate captions in first slide on page load 
	doAnimations($firstAnimatingElems);
	
	//Pause carousel  
	$myCarousel.carousel('pause');
	
	
	//Other slides to be animated on carousel slide event 
	$myCarousel.on('slide.bs.carousel', function (e) {
		var $animatingElems = $(e.relatedTarget).find("[data-animation ^= 'animated']");
		doAnimations($animatingElems);
	});  
    // $('#carousel-example-generic').carousel({
    //     interval:3000,
    //     pause: "false"
    // });

    (function($) {
    $.fn.swipeCarousel = function(options) {
        var defaults = {
            threshold: 50,   // минимальное расстояние в пикселях для срабатывания
            preventScroll: true // отключать прокрутку страницы при свайпе по карусели
        };
        var settings = $.extend({}, defaults, options);

        return this.each(function() {
            var $carousel = $(this);
            var startX = 0;
            var startY = 0;
            var isSwiping = false;

            $carousel.on('touchstart', function(e) {
                var touch = e.originalEvent.touches[0];
                startX = touch.pageX;
                startY = touch.pageY;
                isSwiping = false;
            });

            $carousel.on('touchmove', function(e) {
                var touch = e.originalEvent.touches[0];
                var deltaX = touch.pageX - startX;
                var deltaY = touch.pageY - startY;

                // Если движение преимущественно горизонтальное и превышает порог 10px
                if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 10) {
                    if (settings.preventScroll) {
                        e.preventDefault(); // предотвращаем вертикальную прокрутку
                    }
                    isSwiping = true;
                }
            });

            $carousel.on('touchend', function(e) {
                if (!isSwiping) return;
                var touch = e.originalEvent.changedTouches[0];
                var deltaX = touch.pageX - startX;
                if (Math.abs(deltaX) >= settings.threshold) {
                    if (deltaX > 0) {
                        // свайп вправо → предыдущий слайд
                        $carousel.carousel('prev');
                    } else {
                        // свайп влево → следующий слайд
                        $carousel.carousel('next');
                    }
                }
                isSwiping = false;
            });
        });
    };
})(jQuery);

// Инициализация для всех каруселей на странице
$(document).ready(function() {
    $('.carousel').swipeCarousel({
        threshold: 50  // можно изменить порог при необходимости
    });
});
	
})(jQuery);	



$(document).ready(function() {
    $('[data-fancybox]').fancybox({
        thumbs: {
            autoStart : true,
            axis: 'x',
        },
        toolbar: false,
        protect: true,
        transitionEffect : "slide",
        wheel: true
    });
});

$(function() {
var showcase = $("#showcase")
showcase.Cloud9Carousel({
    yOrigin: 30,
    yRadius: 30,
    itemClass: "card",
    buttonLeft: $(".snav-left"),
    buttonRight: $(".snav-right"),
    bringToFront: true,
    onLoaded: function() {
        showcase.css('visibility', 'visible')
        showcase.fadeIn( 100 )
    }
})

$("a.scroll-to-route").on("click", function(e){
    e.preventDefault();
    var scroll_to_route = $(this).attr('href');
    $('html, body').stop().animate({
        scrollTop: $(scroll_to_route).offset().top - 80
    }, 500);
});

var bg = document.querySelector('.item-bg');
var items = document.querySelectorAll('.news__item');
var item = document.querySelector('.news__item');

function cLog(content) {
    console.log(content)
}

if($(window).width() > 800) {
    $(document).on("mouseover", ".news__item", function (_event, _element) {

        var newsItem = document.querySelectorAll('.news__item');
        newsItem.forEach(function (element, index) {
            element.addEventListener('mouseover', function () {
                var x = this.getBoundingClientRect().left;
                var y = this.getBoundingClientRect().top;
                var width = this.getBoundingClientRect().width;
                var height = this.getBoundingClientRect().height;

                $('.news__item').removeClass('active');
                // $('.news__item').removeClass('active');

            });

            element.addEventListener('mouseleave', function () {
                $('.news__item').removeClass('active');
            });

        });

    });
}


var swiper = new Swiper('.news-slider', {
    effect: 'coverflow',
    grabCursor: true,
    loop: true,
    centeredSlides: true,
    keyboard: true,
    spaceBetween: 0,
    slidesPerView: 'auto',
    speed: 300,
    coverflowEffect: {
        rotate: 0,
        stretch: 0,
        depth: 0,
        modifier: 3,
        slideShadows: false
    },
    breakpoints: {
        480: {
            spaceBetween: 0,
            centeredSlides: true
        }
    },
    simulateTouch: true,
    navigation: {
        nextEl: '.news-slider-next',
        prevEl: '.news-slider-prev'
    },
    pagination: {
        el: '.news-slider__pagination',
        clickable: true
    },
    on: {
        init: function () {
            var activeItem = document.querySelector('.swiper-slide-active');

            var sliderItem = activeItem.querySelector('.news__item');

            $('.swiper-slide-active .news__item').addClass('active');

            var x = sliderItem.getBoundingClientRect().left;
            var y = sliderItem.getBoundingClientRect().top;
            var width = sliderItem.getBoundingClientRect().width;
            var height = sliderItem.getBoundingClientRect().height;

        }
    }
});

swiper.on('touchEnd', function () {
    $('.news__item').removeClass('active');
    $('.swiper-slide-active .news__item').addClass('active');
});

swiper.on('slideChange', function () {
    $('.news__item').removeClass('active');
});

swiper.on('slideChangeTransitionEnd', function () {
    $('.news__item').removeClass('active');
    var activeItem = document.querySelector('.swiper-slide-active');

    var sliderItem = activeItem.querySelector('.news__item');

    $('.swiper-slide-active .news__item').addClass('active');

    var x = sliderItem.getBoundingClientRect().left;
    var y = sliderItem.getBoundingClientRect().top;
    var width = sliderItem.getBoundingClientRect().width;
    var height = sliderItem.getBoundingClientRect().height;

});

function digits_int(target){
    var val = $(target).val();
    // Определяем, начинается ли значение с минуса
    var negative = /^\s*-/.test(val);
    // Оставляем только цифры
    val = val.replace(/[^0-9]/g, '');
    // Добавляем минус, если он был
    if (negative) {
        val = '-' + val;
    }
    // Разбиваем на разряды по 3 цифры (пробелами), не трогая минус
    val = val.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    $(target).val(val);
}
 
$(function($){
	$('body').on('input', '.type-number', function(e){
		digits_int(this);
	});
});

$('.form_radio_group').click(function(){
    if ($('#radio-1').is(':checked') && $('#radio-5').is(':checked')){
        $('#filter_form').attr('action', '/arenda');
    }
    if ($('#radio-1').is(':checked') && $('#radio-6').is(':checked')){
        $('#filter_form').attr('action', '/sale');
    }

    if ($('#radio-2').is(':checked') && $('#radio-5').is(':checked')){
        $('#filter_form').attr('action', '/house/house-rent-long');
    }
    if ($('#radio-2').is(':checked') && $('#radio-6').is(':checked')){
        $('#filter_form').attr('action', '/house/house-sale');
    }

    if ($('#radio-3').is(':checked') && $('#radio-5').is(':checked')){
        $('#filter_form').attr('action', '/retail-rent');
    }
    if ($('#radio-3').is(':checked') && $('#radio-6').is(':checked')){
        $('#filter_form').attr('action', '/retail-sale');
    }

    if ($('#radio-4').is(':checked') && $('#radio-5').is(':checked')){
        $('#filter_form').attr('action', '/parking');
    }
    if ($('#radio-4').is(':checked') && $('#radio-6').is(':checked')){
        $('#filter_form').attr('action', '/parking-sale');
    }
});

$('input').on('input', function(){
    $(this).removeClass('error-input');
})

    $('#footer-form').on('submit', function(e){
        e.preventDefault(); // Предотвращение обычной отправки формы

        // Проверяем обязательные поля
        let name = $('input[name="name"]').val().trim();
        let phone = $('input[name="phone"]').val().trim();

        $('input[name="name"]').removeClass('error-input');
        $('input[name="phone"]').removeClass('error-input');
        
        if(name.length > 0 && phone.length > 0) {
            $.ajax({
                url: '../components/mailto.php',   // Адрес скрипта, принимающего данные
                type: 'POST',              // Тип запроса
                dataType: 'html',          // Формат ожидаемого ответа
                data: $(this).serialize(), // Поля формы будут преобразованы в строку вида key=value&key=value...
                success: function(response) {
                    $('#footer-form .success-form').show();
                    $('#footer-form')[0].reset();
                }
            });
        }
        if(name.length <= 0) {$('input[name="name"]').addClass('error-input');}
        if(phone.length <= 0) {$('input[name="phone"]').addClass('error-input');}
    });

    $('#footer-form-apart').on('submit', function(e){
        e.preventDefault(); // Предотвращение обычной отправки формы

        // Проверяем обязательные поля
        let square = $('input[name="square"]').val().trim();
        let price = $('input[name="price"]').val().trim();
        let tower = $('input[name="tower"]').val().trim();
        let phone = $('input[name="phone"]').val().trim();

        $('input[name="square"]').removeClass('error-input');
        $('input[name="price"]').removeClass('error-input');
        $('input[name="tower"]').removeClass('error-input');
        $('input[name="phone"]').removeClass('error-input');
        
        if(square.length > 0 && price.length > 0 && tower.length > 0 && phone.length > 0) {
            $.ajax({
                url: '../components/mailto.php',   // Адрес скрипта, принимающего данные
                type: 'POST',              // Тип запроса
                dataType: 'html',          // Формат ожидаемого ответа
                data: $(this).serialize(), // Поля формы будут преобразованы в строку вида key=value&key=value...
                success: function(response) {
                    $('#footer-form-apart .success-form').show();
                    $('#footer-form-apart')[0].reset();
                }
            });
        }
        if(square.length <= 0) {$('input[name="square"]').addClass('error-input');}
        if(price.length <= 0) {$('input[name="price"]').addClass('error-input');}
        if(tower.length <= 0) {$('input[name="tower"]').addClass('error-input');}
        if(phone.length <= 0) {$('input[name="phone"]').addClass('error-input');}
    });

    $('.job-form').on('submit', function(e){
        e.preventDefault(); // Предотвращение обычной отправки формы
        
        var formData = new FormData(this);
        // Проверяем обязательные поля
        let name = $('input[name="job-name"]').val().trim();
        let phone = $('input[name="job-phone"]').val().trim();
        let email = $('input[name="job-email"]').val().trim();
        let position = $('input[name="job-position"]').val().trim();

        $('input[name="job-name"]').removeClass('error-input');
$('input[name="job-phone"]').removeClass('error-input');
$('input[name="job-email"]').removeClass('error-input');
$('input[name="job-position"]').removeClass('error-input');
        
        if(name.length > 0 && phone.length > 0 && email.length > 0 && position.length > 0) {
            $.ajax({
                url: '../components/mailto.php',   // Адрес скрипта, принимающего данные
                type: 'POST',              // Тип запроса
                data: formData,
                contentType: false, 
                processData: false,
                success: function(response) {
                    $('.job-form .success-form').show();
                    $('#job-form')[0].reset();
                }
            });
        }
        if(name.length <= 0) {$('input[name="job-name"]').addClass('error-input');}
        if(phone.length <= 0) {$('input[name="job-phone"]').addClass('error-input');}
        if(email.length <= 0) {$('input[name="job-email"]').addClass('error-input');}
        if(position.length <= 0) {$('input[name="job-position"]').addClass('error-input');}
    });
    $('#owner-form').on('submit', function(e){
        e.preventDefault(); // Предотвращение обычной отправки формы

        // Проверяем обязательные поля
        let name = $('input[name="owner-name"]').val().trim();
        let phone = $('input[name="owner-phone"]').val().trim();

        $('input[name="owner-name"]').removeClass('error-input');
        $('input[name="owner-phone"]').removeClass('error-input');
        
        if(name.length > 0 && phone.length > 0) {
            $.ajax({
                url: '../components/mailto.php',   // Адрес скрипта, принимающего данные
                type: 'POST',              // Тип запроса
                dataType: 'html',          // Формат ожидаемого ответа
                data: $(this).serialize(), // Поля формы будут преобразованы в строку вида key=value&key=value...
                success: function(response) {
                    $('#owner-form .success-form').show();
                    $('#owner-form')[0].reset();
                }
            });
        }
        if(name.length <= 0) {$('input[name="owner-name"]').addClass('error-input');}
        if(phone.length <= 0) {$('input[name="owner-phone"]').addClass('error-input');}
    });


$('.office .carousel-inner img').each(function() {
        $(this).wrap('<a href="'+$(this).attr('src')+'" class="'+$(this).attr('class')+'" data-fancybox="gallery"></a>');
         $(this).removeClass();
});
$('.new_filter button').on('click', function(){
    $('.new_filter').hide();
    $('.filter_form_hide').show();
})

document.querySelectorAll('.dropdown').forEach(function (dropdown) {
  const header       = dropdown.querySelector('.dropdown-header');
  const options      = dropdown.querySelector('.dropdown-options');
  const selectedText = header.querySelector('.selected-text');

  // === Инициализация при загрузке ===
  // Ищем опцию, которая должна быть выбрана по умолчанию (class="def"),
  // и синхронизируем с ней заголовок именно этого дропдауна.
  const defaultBtn = options.querySelector('button.def');
  if (defaultBtn && selectedText) {
    selectedText.textContent = defaultBtn.textContent.trim();
    defaultBtn.closest('li')?.classList.add('active');
  }

  // === Открытие / закрытие ===
  header.addEventListener('click', function (e) {
    e.stopPropagation();
    const isOpen = options.classList.contains('open');

    document.querySelectorAll('.dropdown-options.open').forEach(el => {
      if (el !== options) el.classList.remove('open');
    });
    document.querySelectorAll('.dropdown-header.active').forEach(el => {
      if (el !== header) el.classList.remove('active');
    });

    if (isOpen) {
      options.classList.remove('open');
      header.classList.remove('active');
    } else {
      options.classList.add('open');
      header.classList.add('active');
    }
  });

  // === Выбор пункта ===
  options.querySelectorAll('li').forEach(item => {
    item.addEventListener('click', function (e) {
      e.stopPropagation();

      options.querySelectorAll('li').forEach(li => li.classList.remove('active'));
      this.classList.add('active');

      const button = this.querySelector('button');
      if (button) {
        selectedText.textContent = button.textContent.trim();
        selectedText.classList.remove('placeholder');
      }

      options.classList.remove('open');
      header.classList.remove('active');
    });
  });

  options.addEventListener('click', e => e.stopPropagation());
});

// Клик вне — закрываем всё
document.addEventListener('click', () => {
  document.querySelectorAll('.dropdown-options.open').forEach(el => el.classList.remove('open'));
  document.querySelectorAll('.dropdown-header.active').forEach(el => el.classList.remove('active'));
});

// Escape — закрываем всё
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.dropdown-options.open').forEach(el => el.classList.remove('open'));
    document.querySelectorAll('.dropdown-header.active').forEach(el => el.classList.remove('active'));
  }
});


  const TOWER_NAMES = {
    fed:    'Федерация',
    bnn:    'Башня на Набережной',
    oko:    'Око',
    imp:    'Империя',
    eura:   'Евразия',
    mer:    'Меркурий',
    neva:   'Neva Towers',
    b20:    'Башня 2000',
    sev:    'Северная Башня',
    iqk:    'IQ-квартал',
    nov:    'Novotel',
    citypoint:    'Ситипоинт',
    cmt:    'ЦМТ',
    gstm:    'Город Столиц',
    icity:    'iCity',
    cap:    'Capital Towers',
    grand:    'Grand Tower',
    one:    'One Tower',
  };

  function niceName(code) {
    if (TOWER_NAMES[code]) return TOWER_NAMES[code];
    // fallback: код с заглавной буквы (fed → Fed)
    return code.charAt(0).toUpperCase() + code.slice(1);
  }

  function init() {
    const dropdown = document.getElementById('dropdown-bash');
    if (!dropdown) return;

    const header   = dropdown.querySelector('.dropdown-header');
    const options  = dropdown.querySelector('#dropdownOptions-bash') || dropdown.querySelector('.dropdown-options');
    const selected = dropdown.querySelector('.selected-text');
    if (!header || !options || !selected) return;

    const cards = Array.from(document.querySelectorAll('[data-mybash]'));
    if (!cards.length) return;

    // === 2. Уникальные башни: value -> красивое название ===
    const towerMap = new Map();
    cards.forEach(card => {
      const val = (card.getAttribute('data-mybash') || '').trim();
      if (!val) return;
      if (!towerMap.has(val)) {
        const label = (card.getAttribute('data-mybash-name') || '').trim() || niceName(val);
        towerMap.set(val, label);
      }
    });

    // === 3. Фильтрация через класс d-none ===
    function applyFilter(tower) {
      document.querySelectorAll('[data-mybash]').forEach(card => {
        const cardTower = (card.getAttribute('data-mybash') || '').trim();
        const show = !tower || cardTower === tower;
        card.classList.toggle('d-none', !show);
      });
    }

    // === 4. Обработчик выбора (на кнопке, а не через делегирование) ===
    function handleSelect(e) {
      e.stopPropagation();
      e.preventDefault();

      const btn   = e.currentTarget;
      const tower = (btn.dataset.bash || '').trim();        // '' = «Все башни»
      const label = btn.textContent.trim() || 'Все башни';

      selected.textContent = label;
      selected.classList.toggle('placeholder', !tower);

      options.querySelectorAll('li').forEach(li => li.classList.remove('active'));
      btn.closest('li')?.classList.add('active');

      applyFilter(tower);

      options.classList.remove('open');
      header.classList.remove('active');
    }

    // существующие кнопки (в т.ч. «Все башни»)
    options.querySelectorAll('button.sort').forEach(btn => {
      btn.addEventListener('click', handleSelect);
    });

    // === 5. Добавляем недостающие башни (без дублей) ===
    const existing = new Set(
      Array.from(options.querySelectorAll('button[data-bash]')).map(b => b.dataset.bash)
    );

    Array.from(towerMap.keys())
      .sort((a, b) => towerMap.get(a).localeCompare(towerMap.get(b), 'ru'))
      .forEach(tower => {
        if (existing.has(tower)) return;

        const li = document.createElement('li');
        li.className = 'namebc';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sort';
        btn.dataset.bash   = tower;
        btn.title          = towerMap.get(tower);
        btn.textContent    = towerMap.get(tower);

        li.appendChild(btn);
        options.appendChild(li);
        btn.addEventListener('click', handleSelect);
      });

    // «Все башни» активна по умолчанию
    options.querySelector('button.def')?.closest('li')?.classList.add('active');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

});