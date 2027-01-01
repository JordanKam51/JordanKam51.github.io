const dialog = document.querySelector("#robot-preview");
for (const viewer of document.querySelectorAll(".robot-stage")) setup(viewer);

function setup(viewer) {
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
    if (!sheet) return load(elevation);
    if (!sheet.naturalWidth) return;
    status.textContent = "";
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
    spin.setAttribute("aria-pressed", "false");
    spin.textContent = "Auto-rotate";
  }

  function reset() {
    stop();
    angle = 0;
    elevation = 1;
    scale = 1;
    draw();
  }

  const card = viewer.parentElement;
  const expand = viewer.querySelector("[data-expand]");
  const label = expand.getAttribute("aria-label");
  expand.onclick = () => {
    if (dialog.open) return dialog.close();
    dialog.setAttribute("aria-label", canvas.getAttribute("aria-label"));
    dialog.append(viewer);
    expand.textContent = "×";
    expand.setAttribute("aria-label", "Close");
    dialog.onclose = () => {
      stop();
      card.prepend(viewer);
      expand.textContent = "Expand";
      expand.setAttribute("aria-label", label);
      expand.focus({ preventScroll: true });
    };
    dialog.showModal();
    canvas.focus();
  };

  function load(index) {
    const sheet = new Image();
    sheets[index] = sheet;
    sheet.onload = draw;
    sheet.onerror = () => { status.textContent = "View unavailable"; };
    sheet.src = viewer.dataset.base + "-" + [1, 0, 2][index] + ".webp";
  }
  reset();

  viewer.querySelector("[data-reset]").onclick = reset;
  spin.onclick = () => {
    if (timer) return stop();
    spin.textContent = "Stop rotation";
    spin.setAttribute("aria-pressed", "true");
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
    if (!dialog.open && document.activeElement !== canvas) return;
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
}
