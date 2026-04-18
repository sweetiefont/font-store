const textInput = document.getElementById("textInput");
const previewText = document.getElementById("previewText");
const sizeSlider = document.getElementById("sizeSlider");

textInput.addEventListener("input", () => {
  previewText.textContent = textInput.value;
});

sizeSlider.addEventListener("input", () => {
  previewText.style.fontSize = sizeSlider.value + "px";
});
