var $ = jQuery; // Ensure jQuery is assigned correctly

$(document).ready(function () {

  // if (window.matchMedia('(max-width: 991px)').matches)
  // {
  //     $('.header .navigation_div .hs-item-has-children > a').after('<span class="child-triggerm"><span></span></span>');
  // }
  
  $('.header .menubtn_div .menu_button').click(function() {
    $(this).toggleClass("active");
    $(".header .navigation_div").slideToggle(250);
    $('span.child-triggerm').removeClass('child-open');
    $('.header .navigation_div .hs-menu-children-wrapper').slideUp(250);
    $("header.header .header_search_form_div").slideUp(250);
    return false;
  });

  // $('.header .navigation_div .hs-item-has-children .child-triggerm').click(function() {
  //     $(this).parent().siblings('.hs-item-has-children').removeClass('submenu-open');
  //     $(this).parent().siblings('.hs-item-has-children').find('span.child-triggerm').removeClass('child-open');
  //     $(this).parent().siblings('.hs-item-has-children').find('.hs-menu-children-wrapper').slideUp(250);
  //     $(this).next('.hs-menu-children-wrapper').slideToggle(250);
  //     $(this).next('.hs-menu-children-wrapper').children('.hs-item-has-children').find('.hs-menu-children-wrapper').slideUp(250);
  //     $(this).next('.hs-menu-children-wrapper').children('.hs-item-has-children').find('span.child-triggerm').removeClass('child-open');
  //     $(this).toggleClass('child-open');
  //     $(this).parent().toggleClass('submenu-open');
  //     return false;
  // });
  
  function moveButton() {
    if (window.matchMedia('(max-width: 767px)').matches) { // Use <= to handle slight variations
        $("header.header .button_group").appendTo("header.header .navigation_div");
      } else {
        $("header.header .navigation_div .button_group").appendTo("header.header .right");
      }
  }

  // Run on load and resize
  moveButton();
  $(window).on("resize", moveButton);

  $('.our_clients_section .clients_slider').slick({
    dots: false,
    arrows: false,
    infinite: true,
    speed: 300,
    slidesToShow: 8,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 1441,
        settings: {
          slidesToShow: 6
        }
      },
      {
        breakpoint: 1367,
        settings: {
          slidesToShow: 5
        }
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 4
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3
        }
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 2
        }
      },
      {
        breakpoint: 376,
        settings: {
          slidesToShow: 1
        }
      }
    ]
  });

  if ($(window).width() > 767) {
    $('.usersay_tab_section .tabbing-main').before('<div id="tabs-container"><div class="tabing-title"></div></div>');
    
    $('.usersay_tab_section .tabbing-main .tabs .tabs-title').each(function(i, val){ 
      $(this).attr('data-tab', '#tab-'+(i+1));
    });
    
    $('.usersay_tab_section .tabbing-main .tab-content').each(function(i, val){ 
      $(this).attr('id', 'tab-'+(i+1));
    });
    
    $('.usersay_tab_section .tabbing-main .tabs').each(function(){
      var tabTitle = $(this).find('.tabs-title').clone();
      $('#tabs-container .tabing-title').append(tabTitle);
    });
    
    $(".usersay_tab_section .tabing-title .tabs-title").click(function(event) {
      event.preventDefault();
      $(this).addClass('current');
      $(this).siblings().removeClass('current');
      var tab = $(this).attr('data-tab');
      $(".tab-content").not(tab).css("display", "none");
      $(tab).fadeIn();
    }).filter(':first').click();
  }
  
  if ($(window).width() < 768) {
    $(".usersay_tab_section .tabbing-main .tabs .tabs-title").click(function() {
      $('.tabs-title').not($(this)).removeClass('active');
      $('.tab-content').not($(this).next()).slideUp();
      $(this).addClass('active');
      $(this).next().slideDown(250);
    }).filter(':first').click();
  }

  $(".accordion_title").click( function () {
    if ($(this).hasClass('active')) {
      $(this).next().slideUp(function () {
        $(this).parent().find(".active").removeClass('active');     
      });			
    } else {
      $(this).parent().siblings().find(".active").removeClass('active');
      $(this).parent().siblings().find(".accordion_content.open").slideUp(300);
      $(this).parent().siblings().find(".accordion_content.open").removeClass("open");

      $(this).addClass('active');
      $(this).next().addClass("open").slideDown(300);
    }
  });

  $('.webapp_slider_section .webapp_slider').slick({
    centerMode: true,
    slidesToShow: 3,
    variableWidth: true,
    appendArrows: $('.slider_arrows'),
    responsive: [
      {
        breakpoint: 768,
        settings: {
          arrows: false,
          centerMode: true,
          centerPadding: '40px',
          slidesToShow: 3
        }
      },
      {
        breakpoint: 480,
        settings: {
          arrows: false,
          centerMode: true,
          centerPadding: '40px',
          slidesToShow: 1
        }
      }
    ]
  });

  $('.related_articles_section .ra_slider').each(function() {
    $(this).slick({
      infinite: true,
      speed: 300,
      slidesToShow: 3,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 2000,
      appendArrows: $(this).closest('.related_articles_section').find('.slider_arrows'),
      responsive: [
        {
          breakpoint: 992,
          settings: {
            slidesToShow: 2
          }
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1
          }
        }
      ]
    });
  });  

  $('.testimonial_section .testimonial_slider').slick({
    arrows: false,
    dots: true,
    centerMode: true,
    slidesToShow: 1,
    variableWidth: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          arrows: false,
          centerMode: true,
          centerPadding: '40px',
          slidesToShow: 3
        }
      },
      {
        breakpoint: 480,
        settings: {
          arrows: false,
          centerMode: true,
          centerPadding: '40px',
          slidesToShow: 1
        }
      }
    ]
  });

  const switchWrapper = document.querySelector('.switch');

  if (switchWrapper) {
    const toggle = switchWrapper.querySelector('input');
    const plans = document.querySelector('.plans');

    toggle.addEventListener('change', () => {
      if (toggle.checked) {
        plans.classList.add('yearly');
        plans.classList.remove('monthly');
      } else {
        plans.classList.add('monthly');
        plans.classList.remove('yearly');
      }
    });
  }

});

$(window).resize(function() {
  setTimeout(function() {
      equalheight('.related_articles_section .ra_list .ra_slider .ra_card .content_div .content');
  },360);
});

$(window).load(function() {
  equalheight('.related_articles_section .ra_list .ra_slider .ra_card .content_div .content');
});

AOS.init();

equalheight = function(container){

  var currentTallest = 0,
    currentRowStart = 0,
    rowDivs = new Array(),
    $el,
    topPosition = 0;
  $(container).each(function() {

    $el = $(this);
    $($el).height('auto')
    topPostion = $el.position().top;

    if (currentRowStart != topPostion) {
      for (currentDiv = 0 ; currentDiv < rowDivs.length ; currentDiv++) {
        rowDivs[currentDiv].height(currentTallest);
      }
      rowDivs.length = 0; // empty the array
      currentRowStart = topPostion;
      currentTallest = $el.height();
      rowDivs.push($el);
    } else {
      rowDivs.push($el);
      currentTallest = (currentTallest < $el.height()) ? ($el.height()) : (currentTallest);
    }
    for (currentDiv = 0 ; currentDiv < rowDivs.length ; currentDiv++) {
      rowDivs[currentDiv].height(currentTallest);
    }
  });
}