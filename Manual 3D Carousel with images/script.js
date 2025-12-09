const slider = document.querySelector('.slider');
const items = document.querySelectorAll('.slider .item');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let rotation = 0;
const quantity = items.length;
const step = 360 / quantity;

function updateZIndex() {
  items.forEach(item => {
    const position = parseInt(item.style.getPropertyValue('--position'));
    const angle = (position * step + rotation) % 360;
    // Front half (0-180 deg) has higher z-index
    if (angle > 90 && angle < 270) {
      item.style.zIndex = 0;
    } else {
      item.style.zIndex = 10;
    }
  });
}

prevBtn.addEventListener('click', () => {
  rotation -= step;
  slider.style.setProperty('--rotation', rotation + 'deg');
  updateZIndex();
});

nextBtn.addEventListener('click', () => {
  rotation += step;
  slider.style.setProperty('--rotation', rotation + 'deg');
  updateZIndex();
});

// Fullscreen Functionality
const fullscreen = document.getElementById('fullscreen');
const fullscreenImg = document.getElementById('fullscreenImg');
const closeBtn = document.getElementById('closeBtn');

// Function to show image in Fullscreen
function showFullscreen(imgSrc) {
  fullscreenImg.src = imgSrc;
  fullscreen.style.display = 'flex';
}

// Close Button Click Event
closeBtn.addEventListener('click', () => {
  fullscreen.style.display = 'none';
});

// Show Clicked image in Fullscreen
items.forEach(item => {
  const image = item.querySelector('img');
  image.addEventListener('click', (e) => {
    showFullscreen(e.target.src);
  });
});


// Initialize Z-Index
updateZIndex();