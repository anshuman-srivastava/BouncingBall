const canvas = document.querySelector("#canvas");
const context = canvas.getContext("2d");
const speedInput = document.querySelector("#speed");
const radiusInput = document.querySelector("#radius");
const toggle = document.querySelector("#toggle");
const colors = ["#ea4f64", "#5377e8", "#c05cd6", "#008d82", "#b56b10"];
let colorIndex = 0;
let ball = initialBall();
let running = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let frameId = null;
let lastTime = null;

function initialBall() {
  const radius = Number(radiusInput.value);
  return { x: radius + 5, y: radius + 5, dx: Math.SQRT1_2, dy: Math.SQRT1_2, radius };
}

function draw() {
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.beginPath();
  context.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  const gradient = context.createRadialGradient(
    ball.x - ball.radius / 3, ball.y - ball.radius / 3, 0, ball.x, ball.y, ball.radius
  );
  gradient.addColorStop(0, "#ffffff");
  gradient.addColorStop(1, colors[colorIndex]);
  context.fillStyle = gradient;
  context.fill();
}

function frame(time) {
  if (!running) return;
  if (lastTime !== null) {
    const elapsed = Math.min((time - lastTime) / 1000, 0.05);
    ball = ballPhysics.advance(ball, canvas.width, canvas.height, Number(speedInput.value) * elapsed);
    if (ball.bounced) colorIndex = (colorIndex + 1) % colors.length;
  }
  lastTime = time;
  draw();
  frameId = requestAnimationFrame(frame);
}

function updateToggle() {
  toggle.textContent = running ? "Pause" : "Play";
}

speedInput.addEventListener("input", () => {
  document.querySelector("#speed-value").value = speedInput.value;
});

radiusInput.addEventListener("input", () => {
  ball.radius = Number(radiusInput.value);
  ball.x = Math.min(canvas.width - ball.radius, Math.max(ball.radius, ball.x));
  ball.y = Math.min(canvas.height - ball.radius, Math.max(ball.radius, ball.y));
  document.querySelector("#radius-value").value = radiusInput.value;
  draw();
});

toggle.addEventListener("click", () => {
  running = !running;
  lastTime = null;
  if (running) {
    frameId = requestAnimationFrame(frame);
  } else if (frameId !== null) {
    cancelAnimationFrame(frameId);
    frameId = null;
  }
  updateToggle();
});

document.querySelector("#reset").addEventListener("click", () => {
  ball = initialBall();
  colorIndex = 0;
  lastTime = null;
  draw();
});

updateToggle();
draw();
if (running) frameId = requestAnimationFrame(frame);
