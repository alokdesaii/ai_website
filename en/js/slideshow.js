function init() {
  $('#slideshow img').fadeOut();
  $('#slideshow img:first').fadeIn();
 }
 function slide() {
     var $top = $('#slideshow img:visible');
	 var $next;
  if($top.next().length > 0)
   $next = $top.next();
   else
   $next = $('#slideshow img:first');
   $top.fadeOut();
   $next.fadeIn();
 }
 
 $(document).ready(function() {
  init();
     setInterval( "slide()", 3000 );
 });
