const card = document.getElementById("measurerCard");
const cardSlider = document.getElementById("cardSlider");
const ring = document.getElementById("measurerRing");
const ringSlider = document.getElementById("ringSlider");
const finalResult = document.getElementById("finalResult");

// Ajuste do cartão -> só a altura muda
function adjustCard(delta) {
  cardSlider.value = parseInt(cardSlider.value) + delta;
  updateCard();
}
function updateCard() {
  card.style.height = cardSlider.value + "px";
}
cardSlider.addEventListener("input", updateCard);
updateCard();

// Ajuste do anel
function adjustRing(delta) {
  ringSlider.value = (parseFloat(ringSlider.value) + delta).toFixed(1);
  updateRing();
}
function updateRing() {
  const diameter = ringSlider.value;
  ring.style.width = diameter * 10 + "px";
  ring.style.height = diameter * 10 + "px";
}
ringSlider.addEventListener("input", updateRing);
updateRing();

// Etapas
function nextStep(step) {
  document.querySelectorAll(".step").forEach(s => s.classList.remove("active"));
  document.getElementById("step" + step).classList.add("active");

  if (step === 3) {
    const diameter = parseFloat(ringSlider.value);
    const sizes = [
      {num: 10, mm: 15.9}, {num: 11, mm: 16.2}, {num: 12, mm: 16.5},
      {num: 13, mm: 16.9}, {num: 14, mm: 17.2}, {num: 15, mm: 17.5},
      {num: 16, mm: 17.8}, {num: 17, mm: 18.1}, {num: 18, mm: 18.5},
      {num: 19, mm: 18.8}, {num: 20, mm: 19.1}, {num: 21, mm: 19.4},
      {num: 22, mm: 19.7}, {num: 23, mm: 20.0}, {num: 24, mm: 20.3},
      {num: 25, mm: 20.6}, {num: 26, mm: 21.0}, {num: 27, mm: 21.3},
      {num: 28, mm: 21.6}, {num: 29, mm: 22.0}, {num: 30, mm: 22.3}
    ];
    let found = sizes.find(s => Math.abs(s.mm - diameter) < 0.2);
    finalResult.textContent = found ? "Tamanho do anel: " + found.num : "Não foi possível identificar o tamanho";
    startConfetti();
  }
}

// Confete simples
function startConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const pieces = Array.from({length: 150}, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 6 + 4,
    d: Math.random() * 10 + 10,
    color: `hsl(${Math.random()*360},100%,50%)`,
    tilt: Math.random() * 10 - 10
  }));
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fill();
    });
    update();
  }
  function update() {
    pieces.forEach(p => {
      p.y += p.d/20;
      if (p.y > canvas.height) {
        p.y = 0;
        p.x = Math.random() * canvas.width;
      }
    });
  }
  setInterval(draw, 30);
}
