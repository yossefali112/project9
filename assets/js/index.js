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