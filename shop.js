// One clock for the entire layer. Clip partial tiles at the canvas edges.
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const motion = document.querySelector('#motion');
const statusLine = document.querySelector('output');
const skyButtons = document.querySelectorAll('[data-sky]');
const images = {};
let sky = 'drizzle';
let running = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let elapsed = 0;
let lastTime;
let lastFrame = 0;
let request;

function draw(frame) {
  ctx.drawImage(images.cabin, 0, 0);
  const sx = (frame % 8) * 128;
  const sy = Math.floor(frame / 8) * 128;
  for (let y = 0; y < canvas.height; y += 128) {
    for (let x = 0; x < canvas.width; x += 128) {
      ctx.drawImage(images[sky], sx, sy, 128, 128, x, y, 128, 128);
    }
  }
}

function tick(time) {
  if (running && lastTime !== undefined) elapsed += time - lastTime;
  lastTime = time;
  const frame = Math.floor(elapsed * 16 / 1000) % 32;
  if (frame !== lastFrame) draw(frame);
  lastFrame = frame;
  if (running) request = requestAnimationFrame(tick);
}

async function start() {
  await Promise.all(['cabin', 'drizzle', 'embers'].map(async name => {
    const img = new Image();
    img.src = name + '.png';
    await img.decode();
    images[name] = img;
  }));
  for (const button of skyButtons) {
    button.onclick = () => {
      sky = button.dataset.sky;
      for (const b of skyButtons) b.setAttribute('aria-pressed', String(b === button));
      draw(lastFrame);
    };
  }
  motion.textContent = running ? 'Pause' : 'Play';
  draw(0);
  if (running) request = requestAnimationFrame(tick);
  motion.onclick = () => {
    running = !running;
    motion.textContent = running ? 'Pause' : 'Play';
    lastTime = undefined;
    if (running) request = requestAnimationFrame(tick);
    else cancelAnimationFrame(request);
  };
}
start().catch(() => { statusLine.textContent = 'Missing images. Extract the whole folder before opening.'; });

// Local WAVs play from a user gesture. Never queue two overlapping orders.
const order = document.querySelector('#order');
const cues = ['open', 'coin', 'buy'].map(name => new Audio(name + '.wav'));
order.onclick = async () => {
  order.disabled = true;
  try {
    for (const [index, cue] of cues.entries()) {
      statusLine.textContent = ['Shop open', 'Coin', 'Tea purchased'][index];
      cue.currentTime = 0;
      await cue.play();
      await new Promise(resolve => setTimeout(resolve, 480));
    }
    statusLine.textContent = 'Tea served · play again';
  } catch {
    statusLine.textContent = 'Check the WAV files and audio permissions.';
  } finally {
    order.disabled = false;
  }
};