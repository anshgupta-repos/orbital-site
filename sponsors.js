const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];
function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
resize();
addEventListener("resize", resize);
for (let i = 0; i < 140; i++) {
  stars.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: Math.random() * 1.3 + 0.2, v: Math.random() * 0.2 + 0.04 });
}
(function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255,255,255,0.65)";
  stars.forEach(s => {
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    s.y += s.v; if (s.y > canvas.height) { s.y = 0; s.x = Math.random() * canvas.width; }
  });
  requestAnimationFrame(draw);
})();
emailjs.init("8ow5G0XIZI5IOIUmO");
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  emailjs.sendForm("service_egql9dh", "template_otghca7", this)
    .then(() => { document.getElementById("status").textContent = "Sent. We'll get back to you."; this.reset(); })
    .catch(() => { document.getElementById("status").textContent = "Couldn't send — try again."; });
});
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
menuToggle.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
  menuToggle.textContent = mobileMenu.classList.contains("active") ? "✕" : "☰";
});
document.querySelectorAll("#mobileMenu a").forEach(a => {
  a.addEventListener("click", () => { mobileMenu.classList.remove("active"); menuToggle.textContent = "☰"; });
});
const counters = document.querySelectorAll(".counter");
const obs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.target);
    let n = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const tick = () => { n += step; if (n >= target) el.textContent = target; else { el.textContent = n; requestAnimationFrame(tick); } };
    tick();
    obs.unobserve(el);
  });
});
counters.forEach(c => obs.observe(c));
