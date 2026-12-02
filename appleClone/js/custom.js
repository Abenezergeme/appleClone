// Question 5: (Adding interactivity features on apple.com website’s footer section)
// The following question is based on the responsive Apple website you built back in phase 1. As
// we didn't cover JavaScript back then, we didn't implement some of the interactive features of the
// website that are provided by JavaScript. You can use apple.com’s responsive code we wrote from
// the link provided below to implement the interactivity of apple.com's footer section.


$(document).ready(function () {

    function isMobile() {
        return window.matchMedia("(max-width: 767px)").matches;
    }

    function collapseAll() {
        if (isMobile()) {
            $(".footer-links-wrapper h3").each(function () {
                $(this).next("ul").hide();          
                $(this).addClass("collapsed");     
            });
        } else {
            
            $(".footer-links-wrapper h3").next("ul").show();
            $(".footer-links-wrapper h3").removeClass("collapsed");
        }
    }

    collapseAll();

    $(window).on("resize", collapseAll);

    $(".footer-links-wrapper h3").on("click", function () {
        if (!isMobile()) 
            return;                

        let list = $(this).next("ul");         
        list.slideToggle(200);
        $(this).toggleClass("collapsed");
    });

});