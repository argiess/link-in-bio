const products = document.querySelector('.products');

function enableHorizontalScroll() {
	if (window.innerWidth <= 768) {
		products.addEventListener('wheel', scrollHandler, { passive: false });
	} else {
		products.removeEventListener('wheel', scrollHandler);
	}
}

function scrollHandler(e) {
	e.preventDefault();
	products.scrollLeft += e.deltaY;
}

// Run on load
enableHorizontalScroll();

// Run when resizing screen
window.addEventListener('resize', enableHorizontalScroll);

// -------------------------------------------------------------
