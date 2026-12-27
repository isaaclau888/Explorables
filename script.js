const canvas = document.getElementById("rayCanvas");
const ctx = canvas.getContext("2d");
const slider = document.getElementById("angle");
let n = 1.33;

function draw() {
  ctx.clearRect(0, 0, 600, 350);
  ctx.fillStyle = "#dff3ff";
  ctx.fillRect(0, 175, 600, 175);

  ctx.strokeStyle = "black";
  ctx.beginPath();
  ctx.moveTo(0, 175);
  ctx.lineTo(600, 175);
  ctx.stroke();

  let a = slider.value * Math.PI / 180;
  let b = Math.asin(Math.sin(a) / n);

  ctx.strokeStyle = "orange";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(300 - Math.sin(a) * 150, 175 - Math.cos(a) * 150);
  ctx.lineTo(300, 175);
  ctx.lineTo(300 + Math.sin(b) * 120, 175 + Math.cos(b) * 120);
  ctx.stroke();

  document.getElementById("angleText").textContent = "Angle: " + slider.value + " degrees";
}

slider.addEventListener("input", draw);
draw();

document.getElementById("airBtn").onclick = () => {
  n = 1.00;
  document.getElementById("materialText").textContent = "Air, refractive index 1.00";
  draw();
};
document.getElementById("waterBtn").onclick = () => {
  n = 1.33;
  document.getElementById("materialText").textContent = "Water, refractive index 1.33";
  draw();
};
document.getElementById("glassBtn").onclick = () => {
  n = 1.50;
  document.getElementById("materialText").textContent = "Glass, refractive index 1.50";
  draw();
};

document.getElementById("upBtn").onclick = () => {
  document.getElementById("predictResult").textContent = "Correct! Light speeds up and bends in air, making the straw look lifted up.";
};
document.getElementById("downBtn").onclick = () => {
  document.getElementById("predictResult").textContent = "Try again! Hint: Bending light pulls the straw's image up, not deeper down.";
};

const cCanvas = document.getElementById("criticalCanvas");
const cCtx = cCanvas.getContext("2d");
const cSlider = document.getElementById("criticalAngle");

function drawCritical() {
  cCtx.clearRect(0, 0, 600, 350);
  cCtx.fillStyle = "#dff3ff";
  cCtx.fillRect(0, 175, 600, 175);

  cCtx.strokeStyle = "black";
  cCtx.beginPath();
  cCtx.moveTo(0, 175);
  cCtx.lineTo(600, 175);
  cCtx.stroke();

  let a = cSlider.value * Math.PI / 180;
  cCtx.strokeStyle = "orange";
  cCtx.lineWidth = 3;
  cCtx.beginPath();
  cCtx.moveTo(300 - Math.sin(a) * 120, 175 + Math.cos(a) * 120);
  cCtx.lineTo(300, 175);

  if (cSlider.value < 49) {
    let b = Math.asin(1.33 * Math.sin(a));
    cCtx.lineTo(300 + Math.sin(b) * 120, 175 - Math.cos(b) * 120);
    document.getElementById("criticalResult").textContent = "Refraction: Light crosses the boundary and escapes into the air.";
  } else {
    cCtx.lineTo(300 + Math.sin(a) * 120, 175 + Math.cos(a) * 120);
    document.getElementById("criticalResult").textContent = "Total Internal Reflection: Light is trapped and bounces back inside like a mirror!";
  }
  cCtx.stroke();
}

cSlider.addEventListener("input", drawCritical);
drawCritical();

document.getElementById("quiz1a").onclick = () => {
  document.getElementById("quiz1Result").textContent = "Try again. Hint: Water's refractive index: 1.33 and glass's refractive index: 1.50 to 1.70.";
};
document.getElementById("quiz1b").onclick = () => {
  document.getElementById("quiz1Result").textContent = "You are correct!";
};
document.getElementById("quiz2a").onclick = () => {
  document.getElementById("quiz2Result").textContent = "Try again! Hint: Try looking at 4. Critical Angle.";
};
document.getElementById("quiz2b").onclick = () => {
  document.getElementById("quiz2Result").textContent = "You are correct!";
};