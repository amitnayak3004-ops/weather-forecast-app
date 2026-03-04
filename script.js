const cities = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata", "Hyderabad"];

const input = document.getElementById("cityInput");
const suggestionsBox = document.getElementById("suggestions");

input.addEventListener("input", function () {
  const value = this.value.toLowerCase();
  suggestionsBox.innerHTML = "";

  if (!value) {
    suggestionsBox.style.display = "none";
    return;
  }

  const filtered = cities.filter(city =>
    city.toLowerCase().includes(value)
  );

  filtered.forEach(city => {
    const div = document.createElement("div");
    div.textContent = city;
    div.onclick = () => selectCity(city);
    suggestionsBox.appendChild(div);
  });

  suggestionsBox.style.display = "block";
});

function selectCity(city) {
  input.value = city;
  document.getElementById("cityName").innerText = city;
  suggestionsBox.style.display = "none";
  updateWeather();
}

function updateWeather() {
  const conditions = ["Sunny", "Rainy", "Cloudy"];
  const condition = conditions[Math.floor(Math.random() * 3)];
  const temp = Math.floor(Math.random() * 10) + 25;

  document.getElementById("temperature").innerText = temp + "°";
  document.getElementById("condition").innerText = condition;

  changeBackground(condition);
  updateForecast();
}

function changeBackground(condition) {
  document.body.className = "";
  const rain = document.querySelector(".rain");

  if (condition === "Sunny") {
    document.body.classList.add("sunny");
    rain.style.display = "none";
  }

  if (condition === "Rainy") {
    document.body.classList.add("rainy");
    rain.style.display = "block";
  }

  if (condition === "Cloudy") {
    document.body.classList.add("cloudy");
    rain.style.display = "none";
  }
}

function updateForecast() {
  const forecast = document.getElementById("forecast");
  forecast.innerHTML = "";

  const days = ["Tomorrow", "Day 2", "Day 3"];

  days.forEach(day => {
    const temp = Math.floor(Math.random() * 10) + 25;
    const icons = ["☀", "🌧", "⛅"];
    const icon = icons[Math.floor(Math.random() * 3)];

    forecast.innerHTML += `
      <div class="forecast-card">
        <strong>${day}</strong><br>
        ${temp}°<br>
        ${icon}
      </div>
    `;
  });
}

function refreshWeather() {
  const btn = document.querySelector(".refresh-btn");
  btn.classList.add("rotate");

  setTimeout(() => {
    btn.classList.remove("rotate");
    updateWeather();
  }, 600);
}

updateWeather();
const canvas = document.getElementById("rainCanvas");
const ctx = canvas.getContext("2d");

let rainDrops = [];
let rainCount = 500;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

class RainDrop {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.length = Math.random() * 20 + 10;
    this.speed = Math.random() * 4 + 4;
    this.opacity = Math.random() * 0.5 + 0.2;
  }

  update() {
    this.y += this.speed;
    if (this.y > canvas.height) {
      this.reset();
      this.y = 0;
    }
  }

  draw() {
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(this.x, this.y + this.length);
    ctx.strokeStyle = `rgba(255,255,255,${this.opacity})`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

for (let i = 0; i < rainCount; i++) {
  rainDrops.push(new RainDrop());
}

function animateRain() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  rainDrops.forEach(drop => {
    drop.update();
    drop.draw();
  });

  requestAnimationFrame(animateRain);
}

animateRain();
if (weatherCondition === "Rain") {
   canvas.style.display = "block";
} else {
   canvas.style.display = "none";
}