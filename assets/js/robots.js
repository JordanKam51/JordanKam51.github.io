const viewer = document.querySelector("#robot-preview");
const canvas = viewer.querySelector("canvas");
const context = canvas.getContext("2d");
const spin = viewer.querySelector("[data-spin]");
const status = viewer.querySelector("[role=status]");
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));

let sheets = [];
let angle, elevation, scale, timer, drag;

// Each elevation has a 6 × 6 sheet of views spaced 10 degrees apart.
function draw() {
  const sheet = sheets[elevation];
  if (!sheet?.naturalWidth) return;
  const frame = (Math.round(angle) % 36 + 36) % 36;
  const size = sheet.naturalWidth / 6;
  const crop = size / scale;
  const inset = (size - crop) / 2;
  context.drawImage(sheet, frame % 6 * size + inset, Math.floor(frame / 6) * size + inset,
    crop, crop, 0, 0, canvas.width, canvas.height);
}

function stop() {
  clearInterval(timer);
  timer = null;
  spin.textContent = "Auto-rotate";
}

function reset() {
  stop();
  angle = 0;
  elevation = 1;
  scale = 1;
  draw();
}

for (const button of document.querySelectorAll(".robot-open")) {
  button.onclick = () => {
    viewer.querySelector("strong").textContent = button.querySelector("img").alt;
    status.textContent = "Loading views…";
    sheets = [1, 0, 2].map(index => {
      const sheet = new Image();
      sheet.onload = () => {
        if (!sheets.includes(sheet)) return;
        if (sheets.every(item => item.naturalWidth)) status.textContent = "";
        draw();
      };
      sheet.onerror = () => {
        if (sheets.includes(sheet)) status.textContent = "Some views could not load.";
      };
      sheet.src = viewer.dataset.base + button.dataset.model + "-" + index + ".webp";
      return sheet;
    });
    reset();
    viewer.showModal();
    canvas.focus();
  };
}

viewer.querySelector("[data-close]").onclick = () => viewer.close();
viewer.onclose = () => {
  stop();
  sheets = [];
  context.clearRect(0, 0, canvas.width, canvas.height);
};
viewer.querySelector("[data-reset]").onclick = reset;
spin.onclick = () => {
  if (timer) return stop();
  spin.textContent = "Stop rotation";
  timer = setInterval(() => {
    angle++;
    draw();
  }, 120);
};

canvas.onpointerdown = event => {
  if (!event.isPrimary) return;
  stop();
  canvas.setPointerCapture(event.pointerId);
  drag = { x: event.clientX, y: event.clientY, angle, elevation };
};
canvas.onpointermove = event => {
  if (!canvas.hasPointerCapture(event.pointerId)) return;
  angle = drag.angle + (drag.x - event.clientX) * 24 / canvas.clientWidth;
  elevation = clamp(drag.elevation + Math.round((event.clientY - drag.y) / 65), 0, 2);
  draw();
};

function zoom(direction) {
  scale = clamp(scale + direction * .2, 1, 3);
  draw();
}

for (const button of viewer.querySelectorAll("[data-zoom]")) {
  button.onclick = () => zoom(Number(button.dataset.zoom));
}
canvas.addEventListener("wheel", event => {
  event.preventDefault();
  zoom(-Math.sign(event.deltaY));
}, { passive: false });
canvas.onkeydown = event => {
  switch (event.key) {
    case "ArrowLeft": angle--; break;
    case "ArrowRight": angle++; break;
    case "ArrowUp": elevation = Math.min(2, elevation + 1); break;
    case "ArrowDown": elevation = Math.max(0, elevation - 1); break;
    default: return;
  }
  event.preventDefault();
  stop();
  draw();
};
