const counter = document.getElementById("counter");
const loadingText = document.getElementById("loadingText");
const loader = document.getElementById("loader");
const mainContent = document.getElementById("mainContent");
const slideImage = document.getElementById("slideImage");

let count = 1;

let images = [
    "images/WhatsApp Image 2026-02-14 at 6.03.58 AM 3.jpeg",
    "images/WhatsApp Image 2026-02-14 at 6.03.58 AM 2.jpeg",
    "images/WhatsApp Image 2026-02-14 at 6.03.58 AM.jpeg",
    "images/WhatsApp Image 2026-02-14 at 6.03.59 AM 4.jpeg",
    "images/WhatsApp Image 2026-02-14 at 6.03.59 AM 5.jpeg",
    "images/WhatsApp Image 2026-02-14 at 6.04.00 AM 6.jpeg",
    "images/WhatsApp Image 2026-02-14 at 6.04.00 AM 7.jpeg",
    "images/WhatsApp Image 2026-02-14 at 6.04.00 AM 8.jpeg",
    "images/WhatsApp Image 2026-02-14 at 6.04.01 AM 9.jpeg",
    "images/WhatsApp Image 2026-02-14 at 6.04.01 AM 10.jpeg",
    "images/WhatsApp Image 2026-02-14 at 6.04.02 AM 17.jpeg",
    "images/WhatsApp Image 2026-02-14 at 6.04.02 AM 18.jpeg",
    "images/WhatsApp Image 2026-02-14 at 6.04.04 AM 12.jpeg",
    "images/WhatsApp Image 2026-02-14 at 6.04.04 AM 13.jpeg",
    "images/WhatsApp Image 2026-02-14 at 6.04.04 AM 14.jpeg",
    "images/WhatsApp Image 2026-02-14 at 6.04.04 AM 15.jpeg",
    "images/WhatsApp Image 2026-02-14 at 6.04.05 AM 16.jpeg",
];

let slideIndex = 0;

/* Slideshow */
setInterval(() => {
    slideIndex = (slideIndex + 1) % images.length;
    slideImage.src = images[slideIndex];
}, 1000);

/* Loading Counter */
let loadingInterval = setInterval(() => {
    count++;
    counter.textContent = count;

    if (count >= 100) {
        clearInterval(loadingInterval);
        loadingText.textContent = "click anywhere to open";

        document.addEventListener("click", openSite);
    }
}, 40);

function openSite() {

    document.removeEventListener("click", openSite);

    loader.style.opacity = "0";

    setTimeout(() => {
        loader.style.display = "none";

        mainContent.style.visibility = "visible";
        mainContent.style.opacity = "1";

        document.body.style.overflow = "auto";
    }, 800);
}






document.addEventListener("click", () => {
    const song = document.getElementById("song");
    song.play();
});






/* ---------- FINAL SEQUENCE JS ---------- */
(function () {
  // ========== CONFIG ==========
  const PASSWORD = "mimi"; // <--- change to the nickname/password you want (case-insensitive)
  const RELATIONSHIP_START = "2025-06-01T08:30:00"; // <--- change to your start date/time (ISO string)
  const CELEB_DURATION = 6000; // ms how long fireworks run

  // ========== ELEMENTS ==========
  const secretInput = document.getElementById("secretInput");
  const unlockBtn = document.getElementById("unlockBtn");
  const secretReveal = document.getElementById("secretReveal");
  const timeSection = document.getElementById("time-section");
  const finalYes = document.getElementById("final-yes");
  const timeCounter = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds")
  };
  const yesButtons = document.querySelectorAll(".yes-btn.big");
  const celebrationCanvas = document.getElementById("celebrationCanvas");

  // ========== UTILS ==========
  function normalize(s){ return (s||"").toString().trim().toLowerCase(); }
  function shake(el){
    el.style.transition = "transform .08s ease";
    el.style.transform = "translateX(-8px)";
    setTimeout(()=> el.style.transform = "translateX(8px)", 80);
    setTimeout(()=> el.style.transform = "translateX(0)", 160);
  }

  // ========== PASSWORD LOGIC ==========
  function tryUnlock(){
    const val = normalize(secretInput.value);
    if(!val) { secretInput.focus(); return; }
    if(val === normalize(PASSWORD)){
      unlockSuccess();
    } else {
      shake(secretInput);
      secretInput.value = "";
      secretInput.focus();
    }
  }

  function unlockSuccess(){
    // reveal secret text
    secretReveal.classList.remove("hidden");
    secretReveal.setAttribute("aria-hidden","false");

    // subtle glow on reveal
    document.querySelector(".secret-card").style.boxShadow = "0 18px 60px rgba(255,77,109,0.14)";

    // focus a small delay then show time section
    setTimeout(()=>{
      timeSection.classList.remove("hidden");
      timeSection.style.opacity = "1";
      timeSection.setAttribute("aria-hidden","false");
      startTimeCounter();
      // reveal yes section after small pause
      setTimeout(()=>{
        finalYes.classList.remove("hidden");
        finalYes.style.opacity = "1";
        finalYes.setAttribute("aria-hidden","false");
      }, 1400);
    }, 700);

    // clear input and disable
    secretInput.value = "";
    secretInput.disabled = true;
    unlockBtn.disabled = true;
  }

  unlockBtn.addEventListener("click", tryUnlock);
  secretInput.addEventListener("keydown", (e) => {
    if(e.key === "Enter") tryUnlock();
  });

  // ========== TIME COUNTER ==========
  function startTimeCounter(){
    const start = new Date(RELATIONSHIP_START);
    if(isNaN(start)) return console.warn("Invalid RELATIONSHIP_START:", RELATIONSHIP_START);

    function update(){
      const now = new Date();
      let diff = Math.max(0, now - start); // ms
      const days = Math.floor(diff / (1000*60*60*24));
      diff -= days*(1000*60*60*24);
      const hours = Math.floor(diff / (1000*60*60));
      diff -= hours*(1000*60*60);
      const minutes = Math.floor(diff / (1000*60));
      diff -= minutes*(1000*60);
      const seconds = Math.floor(diff/1000);

      timeCounter.days.textContent = String(days);
      timeCounter.hours.textContent = String(hours).padStart(2,"0");
      timeCounter.minutes.textContent = String(minutes).padStart(2,"0");
      timeCounter.seconds.textContent = String(seconds).padStart(2,"0");
    }

    update();
    setInterval(update, 1000);
  }

  // ========== FIREWORKS / HEARTS on BUTTON CLICK ==========
  // Small, performant canvas-based fireworks + heart burst
  const ctx = celebrationCanvas.getContext && celebrationCanvas.getContext("2d");
  let particles = [], running = false, raf = null;
  function resizeCanvas(){
    celebrationCanvas.width = innerWidth * devicePixelRatio;
    celebrationCanvas.height = innerHeight * devicePixelRatio;
    celebrationCanvas.style.width = innerWidth + "px";
    celebrationCanvas.style.height = innerHeight + "px";
    if(ctx) ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
  }
  function rand(min,max){ return Math.random()*(max-min)+min; }

  function spawnBurst(x,y){
    // burst of particles + a heart bloom
    const colors = ["#FF6C85","#FFB6C1","#FFD1E0","#FF4D6D","#FF8AA0","#FFD580"];
    for(let i=0;i<28;i++){
      particles.push({
        x, y,
        vx: rand(-6,6),
        vy: rand(-10,-2),
        life: rand(80,140),
        age:0,
        size: rand(2,5),
        color: colors[Math.floor(Math.random()*colors.length)],
        gravity: 0.18,
        fade: 0.01 + Math.random()*0.02
      });
    }
    // hearts
    for(let i=0;i<6;i++){
      particles.push({
        x, y,
        vx: rand(-2,2),
        vy: rand(-8,-3),
        life: rand(90,160),
        age:0,
        size: 10+Math.random()*8,
        heart:true,
        color: "#ff4d6d",
        gravity: 0.12,
        fade: 0.008
      });
    }
  }

  function render(){
    if(!ctx) return;
    ctx.clearRect(0,0,celebrationCanvas.width, celebrationCanvas.height);
    for(let i=particles.length-1;i>=0;i--){
      const p = particles[i];
      p.age++;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      const alpha = Math.max(0, 1 - p.age/p.life);
      if(p.heart){
        // draw a simple heart shape
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        const s = p.size;
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.atan2(p.vy, p.vx)*0.2);
        ctx.beginPath();
        ctx.moveTo(0, -s/3);
        ctx.bezierCurveTo(s, -s*1.2, s*1.6, s/4, 0, s);
        ctx.bezierCurveTo(-s*1.6, s/4, -s, -s*1.2, 0, -s/3);
        ctx.fill();
        ctx.restore();
      } else {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
        ctx.fill();
      }
      if(p.age > p.life) particles.splice(i,1);
    }
    if(running) raf = requestAnimationFrame(render);
  }

  function startCelebration(x,y){
    if(!ctx) return;
    resizeCanvas();
    celebrationCanvas.style.opacity = "1";
    running = true;
    spawnBurst(x, y);
    render();
    // auto spawn a few bursts across screen for best effect
    const w = innerWidth, h = innerHeight;
    const bursts = 4;
    for(let i=0;i<bursts;i++){
      setTimeout(()=> spawnBurst(rand(100,w-100), rand(h*0.25, h*0.7)), i*350);
    }
    // stop after CELEB_DURATION
    setTimeout(()=> {
      running = false;
      cancelAnimationFrame(raf);
      // fade out canvas
      celebrationCanvas.style.opacity = "0";
      setTimeout(()=> {
        particles = [];
        if(ctx) ctx.clearRect(0,0,celebrationCanvas.width, celebrationCanvas.height);
      }, 400);
    }, CELEB_DURATION);
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  // ========== Yes Buttons ==========
  yesButtons.forEach(btn=>{
    btn.addEventListener("click", (e)=>{
      // position for burst: center of button
      const rect = btn.getBoundingClientRect();
      const x = rect.left + rect.width/2;
      const y = rect.top + rect.height/2;
      startCelebration(x, y);

      // small animation for the clicked button
      btn.animate([
        { transform: 'scale(1)' },
        { transform: 'scale(1.05) rotate(-2deg)' },
        { transform: 'scale(1)' }
      ], { duration: 480, easing: 'cubic-bezier(.2,.9,.3,1)' });

      // After celebration, show big final overlay text
      setTimeout(()=> {
        showFinalOverlay(btn.dataset.choice);
      }, 900);
    });
  });

  function showFinalOverlay(choice){
    // simple full-screen gentle overlay with a final line
    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.inset = "0";
    overlay.style.background = "rgba(0,0,0,0.6)";
    overlay.style.display = "flex";
    overlay.style.alignItems = "center";
    overlay.style.justifyContent = "center";
    overlay.style.zIndex = "99998";
    overlay.style.backdropFilter = "blur(3px)";
    overlay.style.opacity = "0";
    overlay.style.transition = "opacity .28s ease";
    const box = document.createElement("div");
    box.style.textAlign = "center";
    box.style.color = "white";
    box.style.padding = "26px 28px";
    box.style.borderRadius = "16px";
    box.style.maxWidth = "88%";
    box.style.fontFamily = "'Playfair Display', serif";
    box.innerHTML = `<h1 style="font-family:'Great Vibes',cursive;font-size:52px;margin:0 0 6px;">Forever</h1>
                     <p style="opacity:.95;font-size:18px;margin:6px 0 0;">I choose you, today and every day.</p>`;
    overlay.appendChild(box);
    document.body.appendChild(overlay);
    requestAnimationFrame(()=> overlay.style.opacity = "1" );

    // small pop and then automatic celebration
    setTimeout(()=> {
      startCelebration(innerWidth/2, innerHeight/2);
    }, 200);

    // click overlay to dismiss
    overlay.addEventListener("click", ()=>{
      overlay.style.opacity = "0";
      setTimeout(()=> document.body.removeChild(overlay), 400);
    });
  }

  // ========== nice UX: small enter press for input ==========
  secretInput.addEventListener("focus", ()=> secretInput.setAttribute("aria-label","secret input"));

  // Accessibility: ensure the sections are focusable after reveal
  // (Already setting aria-hidden attributes when revealing)

})();
