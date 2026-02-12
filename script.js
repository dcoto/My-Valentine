// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");


const music = document.getElementById("background-music");

// Click Envelope open next window
let musicStarted = false; // 

envelope.addEventListener("click", () => {
    
    envelope.style.display = "none";
    letter.style.display = "flex";

    setTimeout(() => {
        document.querySelector(".letter-window").classList.add("open");
    }, 50);

    // start music once she click envelope
    if (!musicStarted) {
        musicStarted = true;
        music.volume = 0; // starts slow, increasing
        music.play().catch(() => {
           
        });

        // fade-in 
        let vol = 0;
        const fade = setInterval(() => {
            vol += 0.01;
            if (vol >= 0.15) { // max vol
                vol = 0.15;
                clearInterval(fade);
            }
            music.volume = vol;
        }, 100);
    }
});


// Logic NO btn moving

noBtn.addEventListener("mouseover", () => {
    const min = 150;
    const max = 150;

    //const distance = 140;
    const distance = Math.random() * (max - min) + min;
    const angle = Math.random() * Math.PI * 2;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.5s ease-out";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});


yesBtn.addEventListener("click", () => {
    title.innerHTML = "Gracias a ti";

    catImg.src = "snoopydance.gif";
    document.querySelector(".letter-window").classList.add("final");
    buttons.style.display = "none";

    // zoom 
    catImg.style.animation = "none";
    void catImg.offsetWidth; // reinicia la animación
    catImg.style.animation = "subtle-zoom 5s ease-in-out infinite";

    // Fade 1: out "Gracias a ti"
    setTimeout(() => {
        title.classList.add("hidden");
    }, 2600);

    // Fade 2: in "y a tus ojos"
    setTimeout(() => {
        title.innerHTML = "y a tus ojos";
        title.classList.remove("hidden");
    }, 4800);

    // Fade 3: out"y a tus ojos"
    setTimeout(() => {
        title.classList.add("hidden");
    }, 8200);
});





// TIME LOCK FEB 14
//const unlockDate = new Date("2026-02-14T12:00:00").getTime();

const unlockDate = new Date(Date.now() + 5000).getTime();//test

const lock = document.getElementById("lock-container");
const content = document.getElementById("content");
const countdownEl = document.getElementById("countdown");

function updateLock() {
  const now = Date.now();
  const diff = unlockDate - now;

  //transition timeout, just adding the new class in css
  if (diff <= 0) {
  lock.classList.add("unlocking");

  setTimeout(() => {
    lock.style.display = "none";
    content.style.display = "block";
  }, 800);

  return;
}

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  countdownEl.textContent =
    `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

updateLock();
setInterval(updateLock, 1000);


