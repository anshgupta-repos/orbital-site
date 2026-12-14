const canvas = document.getElementById("stars");

if (canvas) {
  const ctx = canvas.getContext("2d");
  let stars = [];

  function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
  }
  resize();
  addEventListener("resize", resize);

  for (let i = 0; i < 140; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.3 + 0.2,
      v: Math.random() * 0.2 + 0.04
    });
  }

  (function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    stars.forEach(s => {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      s.y += s.v;
      if (s.y > canvas.height) {
        s.y = 0;
        s.x = Math.random() * canvas.width;
      }
    });
    requestAnimationFrame(draw);
  })();
}

const lightbox = document.createElement("div");
lightbox.id = "lightbox";
lightbox.innerHTML = '<span id="closeLightbox">&times;</span><img id="lightboxImage">';
document.body.appendChild(lightbox);
const lightboxImage = document.getElementById("lightboxImage");

document.querySelectorAll(".gallery-feature img, .gallery-card img").forEach(img => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImage.src = img.src;
  });
});
document.getElementById("closeLightbox").onclick = () => { lightbox.style.display = "none"; };
lightbox.onclick = e => { if (e.target === lightbox) lightbox.style.display = "none"; };

const topBtn = document.getElementById("backToTop");
if (topBtn) {
  addEventListener("scroll", () => {
    topBtn.classList.toggle("show", scrollY > 400);
  });
  topBtn.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
}

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
if (menuToggle && mobileMenu) {
  menuToggle.onclick = () => {
    mobileMenu.classList.toggle("active");
    menuToggle.textContent = mobileMenu.classList.contains("active") ? "✕" : "☰";
  };
  mobileMenu.querySelectorAll("a").forEach(a => {
    a.onclick = () => {
      mobileMenu.classList.remove("active");
      menuToggle.textContent = "☰";
    };
  });
}

document.querySelectorAll(".robot-accordion").forEach(robot => {
  const btn = robot.querySelector(".robot-toggle");
  if (!btn) return;
  btn.onclick = () => {
    const open = robot.classList.contains("open");
    document.querySelectorAll(".robot-accordion").forEach(r => r.classList.remove("open"));
    if (!open) robot.classList.add("open");
  };
});

document.querySelectorAll(".info-section").forEach(section => {
  const btn = section.querySelector(".info-toggle");
  if (!btn) return;
  btn.onclick = e => {
    e.stopPropagation();
    section.classList.toggle("open");
  };
});
