let step = 0;

function nextStep() {
  step++;

  const title = document.getElementById("title");
  const text = document.getElementById("text");
  const giftImage = document.getElementById("giftImage");
  const surprise = document.getElementById("surprise");
  const buttons = document.querySelector(".buttons");
  const light = document.getElementById("light");
  const partyDecor = document.getElementById("partyDecor");

  if (step === 1) {
    title.innerText = "İlk kutu geldi 🎀";
    text.innerText = "Ama bu daha başlangıç...";
    giftImage.src = "gift-box.png";
    giftImage.classList.remove("hidden");
    restartGiftAnimation("gift-img gift-appear");
  }

  else if (step === 2) {
    title.innerText = "Kutuyu biraz sallayalım mı?";
    text.innerText = "İçinde bir şey var gibi...";
    giftImage.src = "gift-box.png";
    restartGiftAnimation("gift-img gift-shake");
  }

  else if (step === 3) {
    title.innerText = "Biraz daha bekle...";
    text.innerText = "Hâlâ kapalı ama içinde bir şey oluyor ✨";
    giftImage.src = "gift-box.png";
    restartGiftAnimation("gift-img gift-charge");
  }

  else if (step === 4) {
    title.innerText = "Şimdi açılıyor!";
    text.innerText = "Sürpriz hazırlanıyor...";
    buttons.classList.add("hidden");

    giftImage.src = "gift-box-open.png";
    light.classList.remove("hidden");
    restartGiftAnimation("gift-img gift-open");

    setTimeout(() => {
      burstWave();
      flashScreen();
      restartGiftAnimation("gift-img gift-explode");
      createConfetti();
    }, 900);

    setTimeout(() => {
      title.innerText = "Sürprizzz! 🎉";
      text.innerText = "";
      giftImage.classList.add("hidden");
      light.classList.add("hidden");
      surprise.classList.remove("hidden");
      partyDecor.classList.remove("hidden");
      createConfetti();
    }, 1900);
  }
}

function restartGiftAnimation(className) {
  const giftImage = document.getElementById("giftImage");

  giftImage.className = "hidden";
  void giftImage.offsetWidth;

  giftImage.className = className;
}

function moveButton(button) {
  const messages = [
    "emin misin? 😭",
    "bence yes'e bas",
    "kaçıyorum!",
    "hayır olmaz 😌",
    "son kararın mı?"
  ];

  button.innerText = messages[Math.floor(Math.random() * messages.length)];
  button.style.position = "absolute";
  button.style.left = Math.random() * 75 + "%";
  button.style.top = Math.random() * 75 + "%";
}

const heartCursor = document.getElementById("heartCursor");

document.addEventListener("mousemove", function(e) {
  heartCursor.style.left = e.clientX + "px";
  heartCursor.style.top = e.clientY + "px";
});

function flashScreen() {
  const flash = document.getElementById("flash");

  flash.classList.remove("flash-effect");
  void flash.offsetWidth;
  flash.classList.add("flash-effect");

  setTimeout(() => {
    flash.classList.remove("flash-effect");
  }, 420);
}

function burstWave() {
  const burst = document.getElementById("burst");

  burst.classList.remove("active");
  void burst.offsetWidth;
  burst.classList.add("active");
}

function createConfetti() {
  const confetti = document.getElementById("confetti");
  const emojis = ["💗", "🎉", "✨", "💜", "⭐", "🎀", "🌸"];

  for (let i = 0; i < 65; i++) {
    const piece = document.createElement("div");
    piece.classList.add("confetti-piece");
    piece.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.animationDelay = Math.random() * 1.2 + "s";
    piece.style.fontSize = Math.random() * 14 + 16 + "px";
    confetti.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 4200);
  }
}
document.addEventListener("click", function(e) {
  if (e.target.tagName === "BUTTON") return;
  createFirework(e.clientX, e.clientY);
});

function createFirework(x, y) {
  const emojis = ["✨", "💥", "⭐", "💫", "🎆"];

  for (let i = 0; i < 18; i++) {
    const particle = document.createElement("div");
    particle.classList.add("firework-particle");
    particle.innerText = emojis[Math.floor(Math.random() * emojis.length)];

    particle.style.left = x + "px";
    particle.style.top = y + "px";

    const angle = Math.random() * Math.PI * 2;
    const distance = 50 + Math.random() * 70;

    particle.style.setProperty("--x", Math.cos(angle) * distance + "px");
    particle.style.setProperty("--y", Math.sin(angle) * distance + "px");

    document.body.appendChild(particle);

    setTimeout(() => {
      particle.remove();
    }, 800);
  }
}
const cat = document.getElementById("cat");
let jumpPower = 55;

cat.addEventListener("click", function (e) {
  e.stopPropagation();

  jumpPower += 20;

  if (jumpPower > 180) {
    jumpPower = 55;
  }

  cat.style.setProperty("--jump", `-${jumpPower}px`);

  cat.classList.remove("cat-jump");
  void cat.offsetWidth;
  cat.classList.add("cat-jump");
});