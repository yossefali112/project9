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
const contactForm = document.querySelector("#contact form");
const selects = contactForm.querySelectorAll(".custom-select");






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


const rules = {
    "full-name": [/^(?=.{3,50}$)[\p{L}\p{M}]+(?:[ '\-][\p{L}\p{M}]+)*$/u, "اكتب اسم صحيح (حروف بس، من 3 لـ 50)"],
    "email": [/^[A-Za-z0-9._%+\-]+@(?:[A-Za-z0-9\-]+\.)+[A-Za-z]{2,}$/, "اكتب بريد إلكتروني صحيح"],
    "phone": [/^(?:(?:\+|00)20|0)1[0125]\d{8}$/, "اكتب رقم موبايل مصري صحيح"],
    "project-details": [/^[\s\S]{10,1000}$/, "اكتب من 10 لـ 1000 حرف"]
  };

  function showError(element, message) {
    let error = element.parentElement.querySelector(".field-error");
    if (!error) {
      error = document.createElement("p");
      error.className = "field-error";
      error.setAttribute("role", "alert");
      error.style.cssText = "color:#ef4444;margin-top:8px;font-size:14px";
      element.parentElement.appendChild(error);
    }
    error.textContent = message;
    element.style.borderColor = message ? "#ef4444" : "";
    element.setAttribute("aria-invalid", message ? "true" : "false");

  }


  function validateField(id) {
    const field = document.getElementById(id);
    let value = field.value.trim();
    if (id === "phone") {
      value = value.replace(/[٠-٩]/g, d => d.charCodeAt(0) - 0x0660).replace(/[\s\-]/g, "");
      if (value === "") { showError(field, ""); return true; }
    }
    const valid = rules[id][0].test(value);
    showError(field, valid ? "" : rules[id][1]);
    return valid;
  }

  function toggleSelect(select, open) {
    select.parentElement.querySelector(".custom-options").classList.toggle("hidden", !open);
    select.setAttribute("aria-expanded", String(open));
  }
  
  selects.forEach(function (select) {
    const text = select.querySelector(".selected-text");
    text.dataset.placeholder = text.textContent;
  
    select.addEventListener("click", function () {
      toggleSelect(select, select.getAttribute("aria-expanded") !== "true");
    });
  
    const options = select.parentElement.querySelectorAll(".custom-option");
    options.forEach(function (option) {
      option.tabIndex = 0;
      option.addEventListener("click", function () {
        select.dataset.value = option.dataset.value;
        text.textContent = option.dataset.value;
        toggleSelect(select, false);
        showError(select, "");
      });
    });
  
    select.parentElement.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        event.target.click();
      }
      if (event.key === "Escape") toggleSelect(select, false);
    });
  
    document.addEventListener("click", function (event) {
      if (!select.parentElement.contains(event.target)) toggleSelect(select, false);
    });
  });
  
  Object.keys(rules).forEach(function (id) {
    document.getElementById(id).addEventListener("input", function () {
      if (this.getAttribute("aria-invalid") === "true") validateField(id);
    });
  });
  
  const formStatus = document.createElement("p");
  formStatus.setAttribute("role", "status");
  formStatus.style.cssText = "color:#10b981;text-align:center";
  contactForm.appendChild(formStatus);
  
  contactForm.noValidate = true;
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    let valid = Object.keys(rules).map(validateField).every(Boolean);
  
    selects.forEach(function (select) {
      const chosen = Boolean(select.dataset.value);
      showError(select, chosen ? "" : "اختار من القائمة");
      if (!chosen) valid = false;
    });
  
    if (!valid) {
      contactForm.querySelector('[aria-invalid="true"]').focus();
    }
  
    formStatus.textContent = valid ? "البيانات صحيحة ✓ (بس إرسال الرسائل لسه مش متفعّل)" : "";
  });