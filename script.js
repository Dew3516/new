// === Customize these ===
const BOYFRIEND_NAME = "My Love"; // change his name
const SHARE_MESSAGE = "Will you be my Valentine? 💘"; // share text

// Set the name in UI
document.getElementById("hisName").textContent = BOYFRIEND_NAME;

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const confettiBtn = document.getElementById("confettiBtn");
const whatsAppBtn = document.getElementById("whatsAppBtn");
const finalMessage = document.getElementById("finalMessage");

let noCount = 0;

// WhatsApp share link (works on phone + web)
const pageUrl = encodeURIComponent(window.location.href);
const text = encodeURIComponent(`${SHARE_MESSAGE}\n\nFrom: ${BOYFRIEND_NAME} 💖\n${window.location.href}`);
whatsAppBtn.href = `https://wa.me/?text=${text}`;

// Floating hearts
const heartsLayer = document.querySelector(".hearts");
const heartEmojis = ["💗","💖","💘","💝","💕","❤️"];

function spawnHeart(){
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (4 + Math.random() * 3) + "s";
  heart.style.fontSize = (14 + Math.random() * 18) + "px";
  heartsLayer.appendChild(heart);

  setTimeout(() => heart.remove(), 8000);
}
setInterval(spawnHeart, 450);

// Confetti burst
function confettiBurst(amount = 80){
  for(let i=0;i<amount;i++){
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.animationDuration = (2.2 + Math.random() * 2.8) + "s";
    c.style.transform = `translateY(0) rotate(${Math.random()*360}deg)`;
    c.style.background = `hsl(${Math.floor(Math.random()*360)}, 90%, 60%)`;
    c.style.borderRadius = Math.random() > 0.5 ? "3px" : "999px";
    document.body.appendChild(c);

    setTimeout(() => c.remove(), 5500);
  }
}

function openModal(){
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function hideModal(){
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

// YES
yesBtn.addEventListener("click", () => {
  finalMessage.innerHTML = `
    <div class="love-letter">
      <div class="heart-top">💖</div>
      
      <h2>To My Forever ❤️</h2>
      
      <p>
        From the moment you came into my life,
        everything became more beautiful. ✨
      </p>
      
      <p>
        Thank you for loving me,
        supporting me, and being my strength.
      </p>
      
      <p class="big-love">
        I love you endlessly,
        today and always. 🌹
      </p>
      
      <div class="signature">
        Forever Yours 💌
      </div>
    </div>
  `;

  openModal();
  confettiBurst(120);
});


// NO (playful: button moves + yes grows)
noBtn.addEventListener("mouseenter", () => {
  noCount++;

  // Move "No" to a random spot inside the card area (safe-ish)
  const card = document.querySelector(".card");
  const rect = card.getBoundingClientRect();

  const maxX = rect.width - noBtn.offsetWidth - 24;
  const maxY = rect.height - noBtn.offsetHeight - 24;

  const x = 12 + Math.random() * Math.max(30, maxX);
  const y = 12 + Math.random() * Math.max(30, maxY);

  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";

  // Make YES button bigger each time
  const scale = 1 + Math.min(0.6, noCount * 0.08);
  yesBtn.style.transform = `scale(${scale})`;

  // Change No text
  const noTexts = ["No 🙈", "Sure? 😅", "Think again 😌", "Come on 🥺", "Okay okay 😭"];
  noBtn.textContent = noTexts[Math.min(noTexts.length - 1, noCount)];
});

// Touch devices: tap "No" moves
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  noBtn.dispatchEvent(new Event("mouseenter"));
});

// Modal controls
closeModal.addEventListener("click", hideModal);
modal.addEventListener("click", (e) => {
  if(e.target === modal) hideModal();
});

confettiBtn.addEventListener("click", () => confettiBurst(120));

const myPhoneNumber = "9470224674"; // Change to your number with country code, no + or spaces
// Replace with your number
// Example Sri Lanka: 94771234567 (NO + sign, NO spaces)

const messageText = encodeURIComponent(
  "Hi! I just saw your beautiful website 💖"
);

document.getElementById("whatsappBtn").href =
  `https://wa.me/${myPhoneNumber}?text=${messageText}`;
