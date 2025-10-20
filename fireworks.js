const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');

let w = canvas.width = window.innerWidth;
let h = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
});

const fireworks = [];
const particles = [];

// Load sound effects
const rocketSound = new Audio('sounds/rocket.mp3');
const burstSound = new Audio('sounds/burst.mp3');

// Preload and configure
rocketSound.volume = 0.4;
burstSound.volume = 0.6;
rocketSound.preload = 'auto';
burstSound.preload = 'auto';

class Firework {
  constructor() {
    this.x = Math.random() * w;
    this.y = h;
    this.targetY = Math.random() * h / 2;
    this.speed = 2 + Math.random() * 2;
    this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
    this.exploded = false;
    this.playedLaunch = false;
  }

  update() {
    this.y -= this.speed;

    if (!this.playedLaunch) {
      // Slight random delay for natural variation
      const s = rocketSound.cloneNode();
      s.currentTime = 0;
      s.volume = 0.3 + Math.random() * 0.2;
      s.play();
      this.playedLaunch = true;
    }

    if (this.y <= this.targetY && !this.exploded) {
      this.explode();
      this.exploded = true;
    }
  }

  explode() {
    for (let i = 0; i < 50; i++) {
      particles.push(new Particle(this.x, this.y, this.color));
    }

    const b = burstSound.cloneNode();
    b.currentTime = 0;
    b.volume = 0.4 + Math.random() * 0.2;
    b.play();
  }

  draw() {
    if (!this.exploded) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
  }
}

class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.velX = (Math.random() - 0.5) * 5;
    this.velY = (Math.random() - 0.5) * 5;
    this.alpha = 1;
    this.size = 2 + Math.random() * 2;
  }

  update() {
    this.x += this.velX;
    this.y += this.velY;
    this.alpha -= 0.02;
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.restore();
  }
}

function animate() {
  ctx.fillStyle = 'rgba(10,10,10,0.2)';
  ctx.fillRect(0, 0, w, h);

  if (Math.random() < 0.05) {
    fireworks.push(new Firework());
  }

  for (let i = 0; i < fireworks.length; i++) {
    fireworks[i].update();
    fireworks[i].draw();
    if (fireworks[i].exploded) fireworks.splice(i, 1);
  }

  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].draw();
    if (particles[i].alpha <= 0) particles.splice(i, 1);
  }

  requestAnimationFrame(animate);
}

animate();
