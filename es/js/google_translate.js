$(window).load(function() {

$("iframe.goog-te-menu-frame").contents().find(".goog-te-menu2-item > div").css({
               "background-color": "#000000",
               "color" : "#FFFFFF"
       });

       $("iframe.goog-te-menu-frame").contents().find(".goog-te-menu2-item-selected > div").css({
               "color": "#FFFFFF"
       });

$("iframe.goog-te-menu-frame").contents().click(function() {
       $("iframe.goog-te-menu-frame").contents().find(".goog-te-menu2-item > div").css({
               "background-color": "#000000",
               "color" : "#FFFFFF"
       });

       $("iframe.goog-te-menu-frame").contents().find(".goog-te-menu2-item-selected > div").css({
               "color": "#FFFFFF"
       });
});

});