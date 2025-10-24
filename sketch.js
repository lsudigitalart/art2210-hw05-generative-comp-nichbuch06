function setup() {

  createCanvas(800, 800);
  pixelDensity(1);
  noLoop();
  initSimple();
}

let seedVal = 0;
let cols = 6;
let rows = 6;
let bgColor = 240;
let palette = [];

function initSimple() {
  seedVal = floor(random(1, 100000));
  randomSeed(seedVal);
  palette = [
    color(245, 245, 250), 
    color(20, 20, 30), 
    color(45, 120, 200), 
    color(240, 180, 40),
    color(200, 30, 120) 
  ];
  background(red(palette[0]), green(palette[0]), blue(palette[0]));
  drawSimpleGrid();
}
function drawSimpleGrid() {
  background(bgColor);
  stroke(30);
  strokeWeight(2);
  const margin = width * 0.06;
  const w = width - margin * 2;
  const h = height - margin * 2;
  const cellW = w / cols;
  const cellH = h / rows;

  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      push();
      const x = margin + c * cellW + cellW / 2;
      const y = margin + r * cellH + cellH / 2;
      translate(x, y);

      const s = seedVal + c * 31 + r * 97;
      randomSeed(s);

    
      const choice = floor(random(0, 4));
      const size = min(cellW, cellH) * 0.9;

    
  const colIdx = floor(random(1, palette.length));
  const baseStroke = random(1, 6);
      stroke(palette[colIdx]);
      strokeWeight(baseStroke);

      if (choice === 0) patternParallel(size, baseStroke, colIdx);
      else if (choice === 1) patternRotated(size, baseStroke, colIdx);
      else if (choice === 2) patternConcentric(size, baseStroke, colIdx);
      else patternCross(size, baseStroke, colIdx);

      pop();
    }
  }


  noStroke();
  fill(20);
  textSize(12);
  textAlign(RIGHT, BOTTOM);
  text('seed: ' + seedVal, width - 6, height - 6);
}

function patternParallel(size) {
  const lines = 8;
  for (let i = 0; i < lines; i++) {
    push();
    const t = map(i, 0, lines - 1, -size / 2, size / 2);
    translate(t, 0);
    strokeWeight(map(i, 0, lines - 1, 0.8, 6));
    line(0, -size / 2, 0, size / 2);
    pop();
  }
}

function patternRotated(size) {
  const ang = random([PI / 4, PI / 2, PI / 8]);
  push();
  rotate(ang);
  const lines = 6;
  for (let i = 0; i < lines; i++) {
    const t = map(i, 0, lines - 1, -size / 2, size / 2);
    strokeWeight(map(i, 0, lines - 1, 0.8, 5));
    line(t, -size / 2, t, size / 2);
  }
  pop();
}

function patternConcentric(size) {
  noFill();
  const rings = 5;
  for (let i = 0; i < rings; i++) {
    push();
    const sc = map(i, 0, rings - 1, 1, 0.3);
    scale(sc);
    rectMode(CENTER);
    strokeWeight(map(i, 0, rings - 1, 5.5, 0.6));
    if (i % 3 === 0) stroke(palette[2]);
    else if (i % 3 === 1) stroke(palette[3]);
    else stroke(palette[1]);
    rect(0, 0, size, size);
    pop();
  }
}

function patternCross(size) {
  const lines = 4;
  for (let i = 0; i < lines; i++) {
    push();
    rotate((PI / 4) * i);
    strokeWeight(map(i, 0, lines - 1, 1.2, 6));
    line(-size / 2, 0, size / 2, 0);
    pop();
  }
}

function keyPressed() {
  if (key === ' ') {
    initSimple();
    redraw();
  }
  if (key.toLowerCase() === 's') {
    saveCanvas('sol_lewitt_simple_' + seedVal, 'png');
  }
}

function windowResized() {
  const s = min(windowWidth, windowHeight) - 40;
  resizeCanvas(s, s);
  drawSimpleGrid();
}
