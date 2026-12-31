// The falling code, painted on a <canvas>.
// Use it like this: const rain = createRain(canvas); rain.start();
// rain.set({ speed: 8, density: 3, colour: 'red' }) changes it while it runs.

const COLOURS = {
  green: ['#3dff88', '#e6fff0'], // [trail, front of each column]
  blue: ['#5aa2ff', '#eaf3ff'],
  red: ['#ff5a68', '#fff0f1'],
};
const SIZE = 20; // width of a column and height of a row, in pixels
const FONT = `${SIZE - 3}px 'M PLUS 1 Code', monospace`;

// A random Japanese katakana character.
const glyph = () => String.fromCharCode(0x30a2 + Math.floor(Math.random() * 80));

export function createRain(canvas) {
  const pen = canvas.getContext('2d');
  const background = getComputedStyle(canvas).getPropertyValue('--bg').trim();
  const settings = { speed: 5, density: 7, colour: 'green' };
  let columns = [];
  let running = false;
  let frame = 0; // id of the next animation frame
  let lastStep = 0;
  let wind = 0; // -1 (pointer at the left edge) to 1 (right edge); 0 is straight down

  // Move every column down one row.
  function step() {
    // A faint coat of background colour over everything makes old letters fade.
    pen.globalAlpha = 0.13;
    pen.fillStyle = background;
    pen.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    pen.globalAlpha = 1;

    const [trail, front] = COLOURS[settings.colour];
    columns.forEach((column, i) => {
      if (column.turn >= settings.density / 10) return; // this column is resting
      // Repaint the previous front letter in the trail colour.
      if (column.letter) draw(column.letter, column.x, column.row, trail);
      column.row += 1;
      // Drift sideways with the pointer, coming back in on the other side.
      const span = columns.length * SIZE;
      column.x = (column.x + wind * SIZE * 0.6 + span) % span;
      column.letter = glyph();
      draw(column.letter, column.x, column.row, front);
      // Past the bottom: sooner or later, start again from the top.
      if (column.row * SIZE > canvas.clientHeight && Math.random() > 0.92) {
        column.row = 0;
        column.letter = null;
      }
    });
  }

  // One letter, mirrored left to right as in the film.
  function draw(letter, x, row, colour) {
    pen.save();
    pen.translate(x, row * SIZE);
    pen.scale(-1, 1);
    pen.fillStyle = colour;
    pen.fillText(letter, 0, 0);
    pen.restore();
  }

  // Start over with a canvas the size of the window, already full of rain.
  function fill() {
    const { clientWidth: width, clientHeight: height } = canvas;
    const sharpness = window.devicePixelRatio || 1; // keeps letters crisp on dense screens
    canvas.width = width * sharpness;
    canvas.height = height * sharpness;
    pen.setTransform(sharpness, 0, 0, sharpness, 0, 0);
    pen.font = FONT;
    pen.textAlign = 'center';
    pen.fillStyle = background;
    pen.fillRect(0, 0, width, height);
    columns = Array.from({ length: Math.ceil(width / SIZE) }, (_, i) => ({
      x: i * SIZE + SIZE / 2,
      row: Math.floor(Math.random() * (height / SIZE)),
      turn: Math.random(), // decides whether this column falls at the current density
      letter: null,
    }));
    for (let i = 0; i < 30; i += 1) step();
  }

  // The browser calls this before each screen refresh, and not while the tab is hidden.
  function tick(time) {
    frame = requestAnimationFrame(tick);
    if (time - lastStep < 150 - settings.speed * 12) return;
    lastStep = time;
    step();
  }

  // The further the pointer is from the middle, the more the rain leans that way.
  window.addEventListener('pointermove', (event) => {
    wind = (event.clientX / window.innerWidth) * 2 - 1;
  });
  // Fall straight again when the pointer leaves the window.
  document.documentElement.addEventListener('pointerleave', () => { wind = 0; });
  window.addEventListener('resize', () => { if (running) fill(); });

  return {
    start() {
      running = true;
      fill();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(tick);
      // Repaint once the web font has arrived, so a still picture uses it too.
      document.fonts.load(FONT, 'アイウ').then(() => { if (running) fill(); }, () => {});
    },
    stop() {
      running = false;
      cancelAnimationFrame(frame);
    },
    set(changes) {
      Object.assign(settings, changes);
    },
  };
}
