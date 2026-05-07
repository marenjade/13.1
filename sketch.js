let seaweed = [];

function setup() {
  const canvas = createCanvas(860, 520);
  canvas.parent("sketch-holder");

  for (let i = 0; i < 15; i++) {
    const x = map(i, 0, 14, 42, width - 42);
    const tallness = random(170, 340);
    const strandColor = random([
      color(72, 145, 113, 255),
      color(91, 164, 132, 255),
      color(49, 121, 105, 255),
      color(116, 176, 143, 255),
    ]);

    seaweed.push(new Seaweed(x, height - 42, tallness, strandColor));
  }
}

function draw() {
  drawWater();
  drawSand();

  for (let strand of seaweed) {
    strand.show();
  }
}

function drawWater() {
  background(188, 221, 234);
}

function drawSand() {
  noStroke();
  fill(194, 164, 116);
  rect(0, height - 55, width, 55);
}

class Seaweed {
  constructor(x, bottom, tallness, strandColor) {
    this.x = x;
    this.bottom = bottom;
    this.tallness = tallness;
    this.strandColor = strandColor;
    this.swayAmount = random(15, 38);
    this.speed = random(0.018, 0.034);
    this.waveOffset = random(TWO_PI);
    this.width = random(9, 16);
  }

  show() {
    noFill();
    stroke(this.strandColor);
    strokeWeight(this.width);
    strokeCap(ROUND);
    beginShape();

    for (let i = 0; i <= 18; i++) {
      const percent = i / 18;
      const y = this.bottom - percent * this.tallness;
      const motion = sin(frameCount * this.speed + percent * 4 + this.waveOffset);
      const x = this.x + motion * this.swayAmount * percent;
      curveVertex(x, y);
    }

    endShape();

    this.drawLeaves();
  }

  drawLeaves() {
    noStroke();
    fill(red(this.strandColor), green(this.strandColor), blue(this.strandColor), 255);

    for (let i = 4; i <= 15; i += 3) {
      const percent = i / 18;
      const y = this.bottom - percent * this.tallness;
      const motion = sin(frameCount * this.speed + percent * 4 + this.waveOffset);
      const x = this.x + motion * this.swayAmount * percent;
      const side = i % 2 === 0 ? -1 : 1;
      const leafSway = sin(frameCount * this.speed + i) * 5;

      push();
      translate(x, y);
      rotate(side * 0.8 + leafSway * 0.03);
      ellipse(side * 12, 0, 28, 9);
      pop();
    }
  }
}
