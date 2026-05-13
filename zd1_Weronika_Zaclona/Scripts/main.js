$(document).ready(function(){

    $(".hero-title").hide().fadeIn(2000);
    $("nav a").click(function(event){
        event.preventDefault();

        const cel = $(this).attr("href");

        $("html,body").animate({
            scrollTop: $(cel).offset().top 
        },800);


    })

    $(window).scroll(function(){
        if($(this).scrollTop()>300){
            $("#backToTop").fadeIn();
        }
        else{
            $("#backToTop").fadeOut();
        }
    });

    $("#backToTop").click(function(){
        $("html,body").animate({
            scrollTop: $("#sekcja1").offset().top
        },800);
    });

    $(".filter-btn").click(function () {
        const filtr = $(this).attr("data-filter");

        $(".filter-btn").removeClass("active");
        $(this).addClass("active");

        if (filtr === "all") {
            $(".filter-item").hide().fadeIn(600);
            $(".technical-list").css("display", "grid");
        } else {
            $(".filter-item").hide();
            $("." + filtr).fadeIn(600);

            if (filtr === "techniczne") {
                $(".technical-list").css("display", "grid");
            }
        }
    });
    


});

