let isEyedropperMode = false;

chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
  if (request.action === 'toggleMode') {
    isEyedropperMode = request.isEyedropperMode;
    if (isEyedropperMode) {
      document.addEventListener('contextmenu', handleRightClick);
    } else {
      document.removeEventListener('contextmenu', handleRightClick);
    }
  }
});

function handleRightClick(e) {
  e.preventDefault(); // Prevent the default right-click behavior
  const color = getClickedColor(e.clientX, e.clientY);
  chrome.runtime.sendMessage({ action: 'updateColorInfo', color: color });
}

function getClickedColor(x, y) {
  const pixel = getPixelAtPosition(x, y);
  return rgbToHex(pixel[0], pixel[1], pixel[2]);
}

function getPixelAtPosition(x, y) {
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 1, 1);
  const pixel = ctx.getImageData(x, y, 1, 1).data;
  return [pixel[0], pixel[1], pixel[2]];
}

function rgbToHex(r, g, b) {
  return '#' + componentToHex(r) + componentToHex(g) + componentToHex(b);
}

function componentToHex(c) {
  const hex = c.toString(16);
  return hex.length == 1 ? '0' + hex : hex;
}
