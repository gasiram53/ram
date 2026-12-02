document.documentElement.classList.add("js");

if (window.AOS) {
  window.AOS.init({
    duration: 700,
    easing: "ease-out-cubic",
    once: true,
    offset: 60,
  });
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const typedRole = document.querySelector("#typed-role");

if (typedRole && !reducedMotion) {
  const roles = ["Python Developer", "Full Stack Developer", "Data Analyst", "MCA Graduate"];
  let roleIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  const type = () => {
    const role = roles[roleIndex];
    characterIndex += deleting ? -1 : 1;
    typedRole.textContent = role.slice(0, characterIndex);
    if (!deleting && characterIndex === role.length) {
      deleting = true;
      window.setTimeout(type, 1500);
    } else if (deleting && characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      window.setTimeout(type, 240);
    } else {
      window.setTimeout(type, deleting ? 34 : 58);
    }
  };
  window.setTimeout(type, 700);
}

const canvas = document.querySelector("#particles");
const context = canvas?.getContext("2d");
let particles = [];

function resizeParticles() {
  if (!canvas || !context) return;
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = document.documentElement.clientHeight;
  canvas.width = viewportWidth * window.devicePixelRatio;
  canvas.height = viewportHeight * window.devicePixelRatio;
  canvas.style.width = `${viewportWidth}px`;
  canvas.style.height = `${viewportHeight}px`;
  context.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  particles = Array.from({ length: Math.min(44, Math.floor(viewportWidth / 34)) }, () => ({
    x: Math.random() * viewportWidth,
    y: Math.random() * viewportHeight,
    vx: (Math.random() - 0.5) * 0.12,
    vy: (Math.random() - 0.5) * 0.12,
    r: Math.random() * 1.2 + 0.3,
  }));
}

function drawParticles() {
  if (!canvas || !context || reducedMotion) return;
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = document.documentElement.clientHeight;
  context.clearRect(0, 0, viewportWidth, viewportHeight);
  particles.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    if (particle.x < 0 || particle.x > viewportWidth) particle.vx *= -1;
    if (particle.y < 0 || particle.y > viewportHeight) particle.vy *= -1;
    context.beginPath();
    context.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
    context.fillStyle = "rgba(173,140,255,.38)";
    context.fill();
  });
  window.requestAnimationFrame(drawParticles);
}

if (canvas && context) {
  resizeParticles();
  window.addEventListener("resize", resizeParticles);
  drawParticles();
}
