class KongaScene {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.style.display = 'block';
    this.element = this.canvas;
    this.ctx = this.canvas.getContext('2d');

    this.particles = [];
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    for (let i = 0; i < 100; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        r: Math.random() * 3 + 1,
        dx: (Math.random() - 0.5) * 2,
        dy: (Math.random() - 0.5) * 2
      });
    }
  }

  setSize(width, height) {
    this.canvas.width = width;
    this.canvas.height = height;
  }

  main() {
    requestAnimationFrame(() => this.main());
    this.draw();
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.fillStyle = "white";

    this.particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      p.x += p.dx;
      p.y += p.dy;

      if (p.x < 0) p.x = this.canvas.width;
      if (p.x > this.canvas.width) p.x = 0;
      if (p.y < 0) p.y = this.canvas.height;
      if (p.y > this.canvas.height) p.y = 0;
    });
  }
}
