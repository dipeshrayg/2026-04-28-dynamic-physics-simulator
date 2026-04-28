const canvas = document.getElementById('simulation');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Vector {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  add(v) {
    return new Vector(this.x + v.x, this.y + v.y);
  }

  subtract(v) {
    return new Vector(this.x - v.x, this.y - v.y);
  }

  scale(scalar) {
    return new Vector(this.x * scalar, this.y * scalar);
  }

  dot(v) {
    return this.x * v.x + this.y * v.y;
  }

  magnitude() {
    return Math.sqrt(this.x ** 2 + this.y ** 2);
  }

  normalize() {
    const mag = this.magnitude();
    return mag > 0 ? this.scale(1 / mag) : new Vector(0, 0);
  }
}

class Ball {
  constructor(x, y, radius, mass, velocity, color) {
    this.position = new Vector(x, y);
    this.radius = radius;
    this.mass = mass;
    this.velocity = velocity;
    this.color = color;
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.closePath();
  }

  update(deltaTime) {
    const gravity = new Vector(0, 9.8 * deltaTime);
    this.velocity = this.velocity.add(gravity);
    this.position = this.position.add(this.velocity);

    // Collision with walls
    if (this.position.x - this.radius < 0 || this.position.x + this.radius > canvas.width) {
      this.velocity.x *= -1;
    }

    if (this.position.y - this.radius < 0 || this.position.y + this.radius > canvas.height) {
      this.velocity.y *= -1;
    }

    // Ensure ball stays in bounds
    this.position.x = Math.max(this.radius, Math.min(canvas.width - this.radius, this.position.x));
    this.position.y = Math.max(this.radius, Math.min(canvas.height - this.radius, this.position.y));
  }
}

const balls = [];
for (let i = 0; i < 10; i++) {
  const radius = Math.random() * 20 + 10;
  const x = Math.random() * (canvas.width - radius * 2) + radius;
  const y = Math.random() * (canvas.height - radius * 2) + radius;
  const mass = radius / 2;
  const velocity = new Vector((Math.random() - 0.5) * 100, (Math.random() - 0.5) * 100);
  const color = `hsl(${Math.random() * 360}, 50%, 50%)`;
  balls.push(new Ball(x, y, radius, mass, velocity, color));
}

let lastTime = 0;
function animate(time) {
  const deltaTime = (time - lastTime) / 1000;
  lastTime = time;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const ball of balls) {
    ball.update(deltaTime);
    ball.draw(ctx);
  }

  requestAnimationFrame(animate);
}

animate(0);