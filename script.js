/* ------------------- Setup ------------------- */
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let w = canvas.width = window.innerWidth;
let h = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
});

/* ------------------- Particles ------------------- */
class Particle {
  constructor(x, y, r, dx, dy, color="#ffffff") {
    this.x = x; this.y = y; this.r = r;
    this.dx = dx; this.dy = dy; this.color = color;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
  update(mouse) {
    this.x += this.dx; this.y += this.dy;
    if (this.x < 0 || this.x > w) this.dx *= -1;
    if (this.y < 0 || this.y > h) this.dy *= -1;
    if(mouse){
      const dist = Math.hypot(this.x - mouse.x, this.y - mouse.y);
      if(dist < 100){
        this.dx += (this.x - mouse.x)/50;
        this.dy += (this.y - mouse.y)/50;
      }
    }
    this.draw();
  }
}

let particles = [];
const particleCount = 100;
function random(min,max){ return Math.random()*(max-min)+min; }
for(let i=0;i<particleCount;i++){
  particles.push(new Particle(random(0,w), random(0,h), random(1,4), random(-1,1), random(-1,1)));
}

let currentMouse = null;
canvas.addEventListener('mousemove', e => currentMouse = {x:e.clientX, y:e.clientY});
canvas.addEventListener('mouseleave', () => currentMouse = null);

canvas.addEventListener('click', e => {
  for(let i=0;i<20;i++){
    const p = new Particle(
      e.clientX, e.clientY,
      random(2,5),
      random(-3,3), random(-3,3),
      `hsl(${Math.random()*360},70%,60%)`
    );
    particles.push(p);
    setTimeout(()=> particles.splice(particles.indexOf(p),1), 2000);
  }
});

/* ------------------- Mood/Color Changer ------------------- */
const themes = [
  {bg:"#1e3c72", color:"#fff"},
  {bg:"#2a5298", color:"#fff"},
  {bg:"#0f2027", color:"#fff"},
  {bg:"#243b55", color:"#fff"},
  {bg:"#1a2a6c", color:"#fff"}
];

let themeIndex = 0;
let currentThemeBg = themes[0].bg; // Initialize before animate

document.getElementById('themeChanger').addEventListener('click', ()=>{
  themeIndex = (themeIndex+1) % themes.length;
  document.body.style.color = themes[themeIndex].color;
  currentThemeBg = themes[themeIndex].bg;
});

/* ------------------- Animate ------------------- */
function animate(){
  ctx.fillStyle = currentThemeBg;
  ctx.fillRect(0,0,w,h);

  particles.forEach(p => p.update(currentMouse));

  requestAnimationFrame(animate);
}

animate();
