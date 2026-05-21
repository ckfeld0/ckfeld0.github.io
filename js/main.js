document.addEventListener("DOMContentLoaded", function(event) {
	
	/* open/close menu on click
	(and make sure dropdown menu is hidden again when closing) */
	const resizeBtn = document.querySelector("[data-resize-btn]");
	resizeBtn.addEventListener("click", function (e) {
		e.preventDefault();
		if ((document.body.classList.contains("sb-expanded"))) {
			var dropdowncont = document.getElementsByClassName("dropdown-container");
			if (dropdowncont[0].style.display === "block") {
				var dropdown = document.getElementsByClassName("dropdown-btn");
				dropdown[0].click();
			}
		}
		document.body.classList.toggle("sb-expanded");
	});

	/* show/hide dropdown menu on click */
	var dropdown = document.getElementsByClassName("dropdown-btn");
	var i;
	for (i = 0; i < dropdown.length; i++) {
		  dropdown[i].addEventListener("click", function() {
				this.classList.toggle("active");
				var dropdownContent = this.nextElementSibling;
				if (dropdownContent.style.display === "block") {
					dropdownContent.style.display = "none";
				} else {
					dropdownContent.style.display = "block";
				}
		  });
	}

});

/* show/hide kofi iframe */
function showHtmlDiv() {
  var htmlShow = document.getElementById("kofi-div");
  if (htmlShow.style.visibility === "hidden") {
	htmlShow.style.opacity = "1";
	htmlShow.style.visibility = "visible";
  } else {
	htmlShow.style.opacity = "0";
	htmlShow.style.visibility = "hidden";
  }
}
	