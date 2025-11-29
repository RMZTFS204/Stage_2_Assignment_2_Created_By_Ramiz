document.addEventListener("DOMContentLoaded", () => {

  // ---------------------------
  // 1. 3D Model Rotation Toggle
  // ---------------------------
  const model = document.getElementById("main-model");
  const button = document.getElementById("toggle-rotate");

  button.addEventListener("click", () => {
    if (model.hasAttribute("auto-rotate")) {
      model.removeAttribute("auto-rotate");  // Stop rotation
      button.textContent = "Start Rotation";
    } else {
      model.setAttribute("auto-rotate", ""); // Start rotation
      button.textContent = "Stop Rotation";
    }
  });

  // ---------------------------
  // 2. PNG Scroll Animation
  // ---------------------------
  const animationImage = document.getElementById("sequence-image");
  const totalFrames = 9; // frames numbered 0–9

  // Calculate scrollable height for smooth mapping
  const maxScroll = document.body.scrollHeight - window.innerHeight;

  window.addEventListener("scroll", () => {
    // Fraction of how far we've scrolled
    const scrollFraction = window.scrollY / maxScroll;

    // Map scroll fraction to frame number
    let frameNumber = Math.min(totalFrames, Math.floor(scrollFraction * totalFrames));

    // Build the file name for the current frame
    const fileName = "frame_" + String(frameNumber).padStart(5, "0") + ".png";

    // Update the PNG image
    animationImage.src = "PNG Sequence/" + fileName;
  });
});
