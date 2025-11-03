const colorPicker = document.getElementById('color-picker');
const colorInfo = document.getElementById('color-info');

// Set the initial color of the color picker
colorPicker.style.backgroundColor = '#ff0000';

// Add a click event listener to the color picker
colorPicker.addEventListener('click', () => {
  // Get the color under the mouse cursor
  const [r, g, b] = getCursorColor(colorPicker);

  // Set the background color of the color picker to the selected color
  colorPicker.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

  // Display the selected color in the color info div
  colorInfo.textContent = `RGB: ${r}, ${g}, ${b}`;

  // Copy the color code to the clipboard
  copyToClipboard(`rgb(${r}, ${g}, ${b})`);
});

// Get the color under the mouse cursor
function getCursorColor(element) {
  const { offsetX, offsetY } = getCursorPosition(element);
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  const imageData = context.getImageData(offsetX, offsetY, 1, 1);
  const data = imageData.data;
  return [data[0], data[1], data[2]];
}

// Get the position of the mouse cursor relative to the element
function getCursorPosition(element) {
  const { left, top } = element.getBoundingClientRect();
  return {
    offsetX: event.clientX - left,
    offsetY: event.clientY - top
  };
}

// Copy the given text to the clipboard
function copyToClipboard(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}
``
