	$( window ).on( "load", function() {
	        console.log( "window loaded" );
	currentFile = getCurrentFileName();

switch(currentFile){
	case "index.htm":
		console.log(currentFile);
		$(".antenna_hover").on("click",function(){	 
			antenna_id = $(this).parent().data('id');

			$.ajax
			({ 
				url: 'index.htm',
				data: {"antenna_id": antenna_id},
				type: 'post',
				success: function(result){
					$('.modal-box').text(result).fadeIn(700, function() {
						setTimeout(function() {
							$('.modal-box').fadeOut();
						}, 2000);
					});
				}
			});
			alert("clicked");
		});
      break;
   case "antenna.htm":
  console.log(currentFile);
      break;
   case "preferences.htm":
     console.log(currentFile);
      break;
}
    });

$(document).ready(function(){

  
  currentFile = getCurrentFileName();

switch(currentFile){
   case "index.htm":
  //    alert(currentFile);
      break;
   case "antenna.htm":
  //    alert(currentFile);
      break;
   case "preferences.htm":
 //    alert(currentFile);
      break;
}

  
  
  
  
  
  
  
});

function getCurrentFileName(){
     pagePathName= window.location.pathname;
    return pagePathName.substring(pagePathName.lastIndexOf("/") + 1);
}
