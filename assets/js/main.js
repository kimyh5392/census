(function($){
    // jumbo-swiper
    var jumboSwiper = new Swiper(".jumbo-swiper", {
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        navigation: {
            prevEl: ".jumbo-prev",
            nextEl: ".jumbo-next",
        },
    });

    // youtube-swiper
    var youtubeSwiper = new Swiper(".youtube-swiper", {
        loop: false,
        navigation: {
            prevEl: ".youtube-prev",
            nextEl: ".youtube-next",
        },
        on: {
            slideChange: function () {
                // 모든 iframe을 찾아서 pause
                document.querySelectorAll(".youtube-swiper iframe").forEach(function (iframe) {
                    // src에 enablejsapi=1 붙었는지 확인!
                    if (iframe && iframe.contentWindow) {
                        iframe.contentWindow.postMessage(
                            '{"event":"command","func":"pauseVideo","args":""}',
                            '*'
                        );
                    }
                });
            }
        }
    });

    // census-swiper
    var censusSwiper = new Swiper(".census-swiper", {
        loop: true,
        allowTouchMove: false,
        navigation: {
            prevEl: ".census-prev",
            nextEl: ".census-next",
        },
    });

    // 최상위(원본) 슬라이드들의 data-text만 미리 배열로 추출
    var slideTexts = $('.census-swiper > .swiper-wrapper > .swiper-slide').not('.swiper-slide-duplicate').map(function(){ 
        return $(this).data('text') || ''; 
    }).get();

    function updateButtonContents() {
        var i = censusSwiper.realIndex; // 항상 원본 인덱스 기준
        var prev = (i - 1 + slideTexts.length) % slideTexts.length;
        var next = (i + 1) % slideTexts.length;

        $('.census-prev').html(slideTexts[prev] ? `<p class="text">${slideTexts[prev]}</p>` : '');
        $('.census-next').html(slideTexts[next] ? `<p class="text">${slideTexts[next]}</p>` : '');
    }

    // 초기 및 슬라이드 변경 시 호출
    updateButtonContents();
    censusSwiper.on('slideChange', updateButtonContents);

    // list-swiper
    var listSwiper01 = new Swiper(".list-swiper01", {
        slidesPerView: 1,
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: {
            el: ".list-pagination01",
            clickable: true,
        },
    });
    var listSwiper02 = new Swiper(".list-swiper02", {
        slidesPerView: 1,
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: {
            el: ".list-pagination02",
            clickable: true,
        },
    });
    var listSwiper03 = new Swiper(".list-swiper03", {
        slidesPerView: 1,
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: {
            el: ".list-pagination03",
            clickable: true,
        },
    });

})(jQuery);