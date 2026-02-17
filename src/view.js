/**
 * Frontend JavaScript for the Staggered Gallery block
 * Handles scroll reveal animations and various scroll styles with optional navigation controls
 */

document.addEventListener('DOMContentLoaded', function() {
	const galleries = document.querySelectorAll('.wp-block-telex-staggered-gallery-slider');

	galleries.forEach(gallery => {
		initGallery(gallery);
	});

	function initGallery(gallery) {
		const track = gallery.querySelector('.staggered-gallery-track');
		const originalItems = Array.from(gallery.querySelectorAll('.gallery-item'));
		const autoScrollDuration = parseInt(gallery.dataset.autoScrollDuration) || 5000;
		const scrollStyle = gallery.dataset.scrollStyle || 'continuous';
		const enableStagger = gallery.dataset.enableStagger === 'true';
		const showControls = gallery.dataset.showControls === 'true';
		const itemsPerSlideDesktop = parseInt(gallery.dataset.itemsPerSlideDesktop) || 4;
		const itemsPerSlideTablet = parseInt(gallery.dataset.itemsPerSlideTablet) || 3;
		const itemsPerSlideMobile = parseInt(gallery.dataset.itemsPerSlideMobile) || 2;
		
		let currentPosition = 0;
		let animationId = null;
		let itemsPerSlide = itemsPerSlideDesktop;
		let itemWidth = 0;
		let gap = 0;
		let isHovered = false;
		let currentIndex = 0;

		if (originalItems.length === 0) return;

		// Apply stagger class if enabled
		if (enableStagger) {
			gallery.classList.add('enable-stagger');
		} else {
			gallery.classList.remove('enable-stagger');
		}

		// Calculate items per slide based on viewport
		function updateItemsPerSlide() {
			const width = window.innerWidth;
			if (width <= 768) {
				itemsPerSlide = itemsPerSlideMobile;
			} else if (width <= 1024) {
				itemsPerSlide = itemsPerSlideTablet;
			} else {
				itemsPerSlide = itemsPerSlideDesktop;
			}
			// Update CSS custom property
			gallery.style.setProperty('--items-per-slide', itemsPerSlide + 1);
		}

		// Clone items for infinite loop
		function setupInfiniteLoop() {
			// Clear existing clones
			const existingClones = track.querySelectorAll('.gallery-item.clone');
			existingClones.forEach(clone => clone.remove());

			// Clone enough items for seamless looping (3x the original set)
			for (let i = 0; i < 3; i++) {
				originalItems.forEach(item => {
					const clone = item.cloneNode(true);
					clone.classList.add('clone', 'revealed');
					track.appendChild(clone);
				});
			}
		}

		// Initialize IntersectionObserver for scroll reveal of original items
		const observerOptions = {
			root: null,
			rootMargin: '0px',
			threshold: 0.1
		};

		const observer = new IntersectionObserver((entries) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					entry.target.classList.add('revealed');
				}
			});
		}, observerOptions);

		// Observe original items only
		originalItems.forEach(item => {
			observer.observe(item);
		});

		// Calculate dimensions
		function updateDimensions() {
			const allItems = track.querySelectorAll('.gallery-item');
			if (allItems.length === 0) return;
			
			itemWidth = allItems[0].offsetWidth;
			gap = parseFloat(getComputedStyle(track).gap) || 0;
		}

		// Update slider position
		function updateSlider() {
			if (!track) return;
			
			if (scrollStyle === 'fade') {
				// Fade transition
				const allItems = track.querySelectorAll('.gallery-item');
				allItems.forEach((item, index) => {
					if (index >= currentIndex && index < currentIndex + itemsPerSlide) {
						item.style.opacity = '1';
						item.style.display = 'block';
					} else {
						item.style.opacity = '0';
						setTimeout(() => {
							if (item.style.opacity === '0') {
								item.style.display = 'none';
							}
						}, 600);
					}
				});
			} else {
				// Slide transition (both continuous and snap)
				track.style.transform = `translateX(${-currentPosition}px)`;
				
				// Reset position when we've scrolled past the first set of originals
				const totalWidth = (itemWidth + gap) * originalItems.length;
				if (currentPosition >= totalWidth) {
					currentPosition -= totalWidth;
					track.style.transition = 'none';
					track.style.transform = `translateX(${-currentPosition}px)`;
					// Force reflow
					void track.offsetWidth;
					if (scrollStyle === 'continuous') {
						track.style.transition = 'transform 0.1s linear';
					} else {
						track.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
					}
				}
			}
		}

		// Continuous scroll animation
		function animateContinuous() {
			if (!isHovered && itemWidth > 0) {
				const pixelsPerMs = (itemWidth + gap) / autoScrollDuration;
				const pixelsPerFrame = pixelsPerMs * 16.67; // ~60fps
				
				currentPosition += pixelsPerFrame;
				updateSlider();
			}
			
			animationId = requestAnimationFrame(animateContinuous);
		}

		// Slide animation (snap to items)
		function animateSlide() {
			if (!isHovered) {
				currentIndex = (currentIndex + 1) % originalItems.length;
				currentPosition = currentIndex * (itemWidth + gap);
				updateSlider();
			}
			
			setTimeout(animateSlide, autoScrollDuration);
		}

		// Fade animation
		function animateFade() {
			if (!isHovered) {
				currentIndex = (currentIndex + 1) % originalItems.length;
				updateSlider();
			}
			
			setTimeout(animateFade, autoScrollDuration);
		}

		// Start animation based on scroll style
		function startAnimation() {
			if (animationId) {
				cancelAnimationFrame(animationId);
			}

			if (scrollStyle === 'continuous') {
				track.style.transition = 'transform 0.1s linear';
				animateContinuous();
			} else if (scrollStyle === 'slide') {
				track.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
				animateSlide();
			} else if (scrollStyle === 'fade') {
				track.classList.add('fade-transition');
				animateFade();
			}
		}

		// Stop animation
		function stopAnimation() {
			if (animationId) {
				cancelAnimationFrame(animationId);
				animationId = null;
			}
		}

		// Navigation controls
		if (showControls) {
			const controlsContainer = document.createElement('div');
			controlsContainer.className = 'gallery-controls';

			const controlsStyle = gallery.dataset.controlsStyle || 'arrows';
			const controlsColor = gallery.dataset.controlsColor || '#000000';
			const controlsBackground = gallery.dataset.controlsBackground || '#ffffff';
			const controlsSize = parseInt(gallery.dataset.controlsSize) || 48;

			const prevButton = document.createElement('button');
			prevButton.className = `gallery-control prev style-${controlsStyle}`;
			prevButton.setAttribute('aria-label', 'Previous');
			prevButton.style.width = `${controlsSize}px`;
			prevButton.style.height = `${controlsSize}px`;
			prevButton.style.color = controlsColor;
			prevButton.style.backgroundColor = controlsBackground;
			prevButton.style.fontSize = `${controlsSize * 0.4}px`;

			const nextButton = document.createElement('button');
			nextButton.className = `gallery-control next style-${controlsStyle}`;
			nextButton.setAttribute('aria-label', 'Next');
			nextButton.style.width = `${controlsSize}px`;
			nextButton.style.height = `${controlsSize}px`;
			nextButton.style.color = controlsColor;
			nextButton.style.backgroundColor = controlsBackground;
			nextButton.style.fontSize = `${controlsSize * 0.4}px`;

			prevButton.addEventListener('click', () => {
				isHovered = true;
				if (scrollStyle === 'fade') {
					currentIndex = (currentIndex - 1 + originalItems.length) % originalItems.length;
				} else {
					currentPosition -= (itemWidth + gap);
					if (currentPosition < 0) {
						currentPosition += (itemWidth + gap) * originalItems.length;
					}
				}
				updateSlider();
				setTimeout(() => { isHovered = false; }, 500);
			});

			nextButton.addEventListener('click', () => {
				isHovered = true;
				if (scrollStyle === 'fade') {
					currentIndex = (currentIndex + 1) % originalItems.length;
				} else {
					currentPosition += (itemWidth + gap);
				}
				updateSlider();
				setTimeout(() => { isHovered = false; }, 500);
			});

			controlsContainer.appendChild(prevButton);
			controlsContainer.appendChild(nextButton);
			gallery.appendChild(controlsContainer);
		}

		// Handle window resize
		let resizeTimer;
		window.addEventListener('resize', () => {
			clearTimeout(resizeTimer);
			resizeTimer = setTimeout(() => {
				const oldItemsPerSlide = itemsPerSlide;
				updateItemsPerSlide();
				
				if (oldItemsPerSlide !== itemsPerSlide) {
					stopAnimation();
					setupInfiniteLoop();
					updateDimensions();
					startAnimation();
				} else {
					updateDimensions();
				}
			}, 250);
		});

		// Pause on hover
		gallery.addEventListener('mouseenter', () => {
			isHovered = true;
		});
		
		gallery.addEventListener('mouseleave', () => {
			isHovered = false;
		});

		// Pause on touch
		gallery.addEventListener('touchstart', () => {
			isHovered = true;
		});
		
		gallery.addEventListener('touchend', () => {
			setTimeout(() => {
				isHovered = false;
			}, 2000);
		});

		// Initialize
		updateItemsPerSlide();
		setupInfiniteLoop();
		updateDimensions();
		startAnimation();
	}
});