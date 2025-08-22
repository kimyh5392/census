(function($){

    function isMobileView() {
        return $(window).width() <= 1024;
    }

    // 메뉴 활성화 함수
    function setMenuEvent() {
        // 기존 이벤트 제거
        $(document).off('mouseenter', '#gnb > ul > li > a');
        $(document).off('mouseleave', '#gnb > ul > li');
        $(document).off('click', '#gnb > ul > li > a');

        if (isMobileView()) {
            // 모바일: 클릭으로 활성화
            $(document).on('click', '#gnb > ul > li.has-child > a', function() {
                $(this).parent().addClass('active');
            });
            $(document).on('click', '#gnb > ul > li.has-child.active > a', function() {
                $(this).parent().removeClass('active');
            });
        } else {
            // PC: 마우스 오버로 활성화
            $(document).on('mouseenter', '#gnb > ul > li > a', function(){
                $('#gnb > ul > li').removeClass('active');
                $(this).parent().addClass('active');
            });
            $(document).on('mouseleave', '#gnb > ul > li', function(){
                $('#gnb > ul > li').removeClass('active');
            });
        }
    }

    // 최초 실행, 리사이즈시 재설정
    $(document).ready(function() {
        setMenuEvent();
        $(window).on('resize', function() {
            setMenuEvent();
        });
    });

    // header scrollred
    $(window).on('scroll', function() {
        if ($(this).scrollTop() > 0) {
            $('header').addClass('scrolled');
        } else {
            $('header').removeClass('scrolled');
        }
    });

})(jQuery);