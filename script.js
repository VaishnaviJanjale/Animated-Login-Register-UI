const container = document.getElementById("container");
const btn = document.getElementById("toggleBtn");
const title = document.getElementById("overlay-title");
const text = document.getElementById("overlay-text");

let isSignup = false;

btn.addEventListener("click", () => {
  isSignup = !isSignup;
  container.classList.toggle("active");

  if (isSignup) {
    title.textContent = "Welcome Back ✨";
    text.textContent = "To keep connected with us please login";
    btn.textContent = "SIGN IN";
  } else {
    title.textContent = "Hello, Friend 👋";
    text.textContent = "Enter your details and start your journey with us";
    btn.textContent = "SIGN UP";
  }
});
const card = document.querySelector(".container");

card.addEventListener("mousemove", (e) => {
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width / 2;
  const y = e.clientY - rect.top - rect.height / 2;

  card.style.transform = `
    rotateX(${ -y / 25 }deg)
    rotateY(${ x / 25 }deg)
  `;
});

card.addEventListener("mouseleave", () => {
  card.style.transform = "rotateX(0) rotateY(0)";
});
document.addEventListener("mousemove", e => {
  document.querySelectorAll(".eye::after");
});

document.querySelectorAll(".eye").forEach(eye => {
  document.addEventListener("mousemove", e => {
    const pupil = eye.querySelector("::after");
  });
});
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

const particles = Array.from({ length: 60 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 2 + 1,
  dx: (Math.random() - 0.5) * 0.2,
  dy: (Math.random() - 0.5) * 0.2
}));

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.x += p.dx;
    p.y += p.dy;

    if (p.x < 0) p.x = canvas.width;
    if (p.y < 0) p.y = canvas.height;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.4)";
    ctx.fill();
  });

  requestAnimationFrame(drawParticles);
}

drawParticles();
document.addEventListener("mousemove", e => {
  const x = (e.clientX / innerWidth - 0.5) * 20;
  const y = (e.clientY / innerHeight - 0.5) * 20;

  document.querySelector(".liquid").style.transform =
    `translate(${x}px, ${y}px)`;
});
