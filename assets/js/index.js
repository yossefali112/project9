const btn = document.getElementById("scroll-to-top")
const html = document.querySelector("html")
const darkBtn = document.getElementById("theme-toggle-button")
const links = document.querySelectorAll("nav a");
let filterBtn = document.querySelectorAll(".portfolio-filter")
let portfolioItem  = document.querySelectorAll(".portfolio-item")
const track = document.getElementById("testimonials-carousel");
const cards = document.querySelectorAll(".testimonial-card");
const nextBtn = document.getElementById("next-testimonial");
const prevBtn = document.getElementById("prev-testimonial");
const settingsToggle = document.getElementById("settings-toggle");
const closeSettings = document.getElementById("close-settings");
const settingsSidebar = document.getElementById("settings-sidebar");
const fontOptions = document.querySelectorAll(".font-option");
const colorsGrid = document.getElementById("theme-colors-grid");
const resetSettings = document.getElementById("reset-settings");
const dots = document.querySelectorAll(".carousel-indicator");







window.addEventListener("scroll", function ()
{
if (window.scrollY > window.innerHeight) {
    btn.classList.remove("invisible", "opacity-0")
    }else{    btn.classList.add("invisible", "opacity-0")
}

})

btn.addEventListener("click",function (){
window.scrollTo({top:0})

})

darkBtn.addEventListener("click" , function(){
html.classList.toggle("dark")

})

window.addEventListener("scroll", function () {
  let currentId = "";

  links.forEach(function (link) {
    const id = link.getAttribute("href").replace("#", "");
    const section = document.getElementById(id);

    if (section && window.scrollY >= section.offsetTop - 100) {
      currentId = id;
    }
  });

  links.forEach(function (link) {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + currentId) {
      link.classList.add("active");
    }
  });
});




for (let i = 0; i < filterBtn.length; i++) {
  const btn = filterBtn[i];

  btn.addEventListener("click", function () {
    const filter = btn.dataset.filter;

    for (let j = 0; j < portfolioItem.length; j++) {
      const item = portfolioItem[j];

      if (filter === "all" || item.dataset.category === filter) {
        item.style.display = "";
      } else {
        item.style.display = "none";
      }
    }
  });
}


let index = 0;

nextBtn.addEventListener("click", function () {
  const cardWidth = cards[0].offsetWidth;
  const visible = Math.round(track.parentElement.clientWidth / cardWidth);
  const maxIndex = cards.length - visible;

  index++;
  if (index > maxIndex) index = maxIndex;

  track.style.transform = "translateX(-" + (index * cardWidth) + "px)";
});

prevBtn.addEventListener("click", function () {
  const cardWidth = cards[0].offsetWidth;
  index--;
  if (index < 0) index = 0;

  track.style.transform = "translateX(-" + (index * cardWidth) + "px)";
});


settingsToggle.addEventListener("click", function () {
  settingsSidebar.classList.remove("translate-x-full");
});

closeSettings.addEventListener("click", function () {
  settingsSidebar.classList.add("translate-x-full");
});

for (let i = 0; i < fontOptions.length; i++) {
    fontOptions[i].addEventListener("click", function () {
      const font = fontOptions[i].dataset.font;
      document.body.style.fontFamily = font + ", sans-serif";
    });
  }

  const colorSets = [
    ["#6366f1", "#8b5cf6", "#a855f7"],
    ["#0ea5e9", "#06b6d4", "#14b8a6"],
    ["#f97316", "#f43f5e", "#ec4899"],
    ["#22c55e", "#84cc16", "#eab308"]
  ];

  
  for (let i = 0; i < colorSets.length; i++) {
    const swatch = document.createElement("button");
    swatch.type = "button";
    swatch.className = "h-10 rounded-lg";
    swatch.style.background = "linear-gradient(135deg, " + colorSets[i][0] + ", " + colorSets[i][2] + ")";
    colorsGrid.appendChild(swatch);
  
    swatch.addEventListener("click", function () {
      document.documentElement.style.setProperty("--color-primary", colorSets[i][0]);
      document.documentElement.style.setProperty("--color-secondary", colorSets[i][1]);
      document.documentElement.style.setProperty("--color-accent", colorSets[i][2]);
    });
  }

  
  resetSettings.addEventListener("click", function () {
    document.body.style.fontFamily = "";
    document.documentElement.style.removeProperty("--color-primary");
    document.documentElement.style.removeProperty("--color-secondary");
    document.documentElement.style.removeProperty("--color-accent");
  });


  let box = 0;

function updateDots() {
  for (let i = 0; i < dots.length; i++) {
    dots[i].style.opacity = i === box ? "1" : "0.4";
  }
}

function move() {
  const cardWidth = cards[0].offsetWidth;
  const visible = Math.round(track.parentElement.clientWidth / cardWidth);
  const maxIndex = cards.length - visible;

  if (box > maxIndex) box = maxIndex;
  if (box < 0) box = 0;

  track.style.transform = "translateX(-" + (box * cardWidth) + "px)";
  updateDots();
}

nextBtn.addEventListener("click", function () { box++; move(); });
prevBtn.addEventListener("click", function () { box--; move(); });

for (let i = 0; i < dots.length; i++) {
  dots[i].addEventListener("click", function () { box = i; move(); });
}


for (let k = 0; k < filterBtn.length; k++) {
  filterBtn[k].style.background = "";
  filterBtn[k].style.color = "";
}

btn.style.background = "linear-gradient(90deg, var(--color-primary), var(--color-secondary))";
btn.style.color = "#fff";