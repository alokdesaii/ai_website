//lets first hide all the sub level menus
$(document).ready(function(){
	$("ul.level1").show();
	$("ul.level2_1").hide();
	$("ul.level2_2").show();
	$("ul.level2_3").hide();
	$("ul.level3_1").hide();
	$("ul.level3_2").hide();
	// on clicking level 1, only the level 1 sublinks should open and rest should stay hidden
	$("a.level1_click").click(function(){
		$("ul.level1").toggle();
		$("ul.level2_1").hide();
		$("ul.level2_2").hide();
		$("ul.level2_3").hide();
		$("ul.level3_1").hide();
		$("ul.level3_2").hide();
	});
	//on clicking level 2.1, its sublink should show and rest should stay hidden
	$("a.level2_1_click").click(function(){
		$("ul.level2_1").toggle();
		$("ul.level2_2").hide();
		$("ul.level2_3").hide();
		$("ul.level3_1").hide();
		$("ul.level3_2").hide();
	});
	//on clicking level 2.2, its sublink should show and rest should stay hidden
	$("a.level2_2_click").click(function(){
		$("ul.level2_2").toggle();
		$("ul.level2_1").hide();
		$("ul.level2_3").hide();
		$("ul.level3_1").hide();
		$("ul.level3_2").hide();
	});
	//on clicking level 2.3, its sublink should show and rest should stay hidden
	$("a.level2_3_click").click(function(){
		$("ul.level2_3").toggle();
		$("ul.level2_1").hide();
		$("ul.level2_2").hide();
		$("ul.level3_1").hide();
		$("ul.level3_2").hide();
	});
	//on clicking level 3.1, its sublink should show and rest should stay hidden
	$("a.level3_1_click").click(function(){
		$("ul.level3_1").toggle();
		$("ul.level3_2").hide();
		$("ul.level2_2").hide();
		$("ul.level2_3").hide();
	});
	//on clicking level 3.1, its sublink should show and rest should stay hidden
	$("a.level3_2_click").click(function(){
		$("ul.level3_2").toggle();
		$("ul.level3_1").hide();
		$("ul.level2_2").hide();
		$("ul.level2_3").hide();
	});
});