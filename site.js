// Hex code under each colour square
document.querySelectorAll('.palette li').forEach(function (li) {
  li.querySelector('code').textContent = li.style.getPropertyValue('--swatch').trim();
});

// Full screen button on the dashboard page
const button = document.querySelector('.fullscreen-btn');
const frame = document.querySelector('.powerbi-frame');
if (button && frame) {
  button.hidden = !frame.requestFullscreen;
  button.addEventListener('click', function () { frame.requestFullscreen(); });
}
