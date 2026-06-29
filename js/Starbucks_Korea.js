$(function(){

    $("a").click(function(e){
        e.preventDefault();
    });
        
    //메뉴작동
    $(".menu > li").hover(function(){
        $(this).children(".sub_menu").stop().slideDown();
    },function(){
        $(".sub_menu").stop().slideUp(100);
    })

    //모바일 메뉴작동
    $(".m_menu > li").click(function(event) {
        event.stopPropagation(); 
        $(this).find(".m_sub_menu").stop(true, true).slideToggle(300);
    });
    
    $(".m_sub_menu li").click(function(event) {
        event.stopPropagation();
        $(this).find(".m_sub_menu_secondary").stop(true, true).slideToggle(300);
    });

    $(".m_menu_on").click(function(){
        $(".m_nav").animate({left: "30%"});
        $(".modal").fadeIn();
    })

    $(".m_menu_close").click(function(){
        $(".m_nav").animate({left: "120%"}) 
        $(".modal").fadeOut();
    })




    //공지사항 슬라이더 작동
    setInterval(function(){
        $(".top_slide").animate({top: "-24px"},500,function(){
            $(".top_slide").append($(".top_slide li").eq(0));
            $(".top_slide").css({top: "0"});
        })
    },2000)

    //공지사항 right 작동
    var nri = 0;
	$(".main_notice_right a").click(function(){
	if(nri==0){
		$(".notice_right_img").addClass('on');
        $("#main .main_prom_slide").slideDown();
		nri = 1;
	}else{
		$(".notice_right_img").removeClass('on');
        $("#main .main_prom_slide").slideUp();
		nri = 0;
		}
	});


    //프로모션 슬라이더
    $(".prom_slide").slick({
        autoplay: true,
        slidesToShow: 1,
        dots:true,
        arrows:true,
        centerMode:true,
        infinite: true,
        centerPadding:"540px",
        responsive: [ 
            {  
                breakpoint: 1024, 
                settings: {
                    centerPadding:"90px",
                } 
            },
            { 
                breakpoint: 480, 
                settings: {	
                    centerPadding:"0px",
                } 
            }
        ]
    }
    );

    //슬라이더 play&stop
    var sw = 0;
	$('.p_s_btn').click(function(){
	if(sw==0){
		$('.p_s_btn').addClass('on');
		$('.prom_slide').slick('slickPause')
		sw = 1;
	}else{
		$('.p_s_btn').removeClass('on');
		$('.prom_slide').slick('slickPlay')
		sw = 0;
		}
	});


    // 슬라이드 애니메이션 효과 플러그인
    AOS.init({
        duration:1000,
        once:true
    })
})