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
  const roles = ["Python Developer", "Full-Stack Developer", "Flask Developer", "Software Developer", "Web Application Developer"];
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

if (window.gsap && !reducedMotion) {
  window.gsap.from(".hero-copy", { opacity: 0, y: 24, duration: 0.85, delay: 0.35 });
  window.gsap.from(".hero-visual", { opacity: 0, scale: 0.94, duration: 1, delay: 0.45 });
}

const canvas = document.querySelector("#particles");
const context = canvas?.getContext("2d");
let particles = [];

function resizeParticles() {
  if (!canvas || !context) return;
  canvas.width = window.innerWidth * window.devicePixelRatio;
  canvas.height = window.innerHeight * window.devicePixelRatio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  particles = Array.from({ length: Math.min(44, Math.floor(window.innerWidth / 34)) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 0.12,
    vy: (Math.random() - 0.5) * 0.12,
    r: Math.random() * 1.2 + 0.3,
  }));
}

function drawParticles() {
  if (!canvas || !context || reducedMotion) return;
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    if (particle.x < 0 || particle.x > window.innerWidth) particle.vx *= -1;
    if (particle.y < 0 || particle.y > window.innerHeight) particle.vy *= -1;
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
