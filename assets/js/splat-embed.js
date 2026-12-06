(function () {
	var iframes = document.querySelectorAll('.splat-viewer');

	function resize() {
		var height = (window.innerHeight / 100) * 75;
		for (var i = 0; i < iframes.length; i++) {
			iframes[i].style.height = height + 'px';
		}
	}

	resize();
	window.addEventListener('resize', resize);
})();
