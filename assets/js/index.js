const btn = document.getElementById("scroll-to-top")
const html = document.querySelector("html")
const darkBtn = document.getElementById("theme-toggle-button")
const links = document.querySelectorAll("nav a");
let filterBtn = document.querySelectorAll(".portfolio-filter")
let portfolioItem  = document.querySelectorAll(".portfolio-item")

console.log(filterBtn.length , portfolioItem.length);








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
   let btn = filterBtn[i];

btn.addEventListener("click", function () {for (let j = 0; j < portfolioItem.length; j++) {
    const filter = btn.dataset.filter;
  
    if (filterBtn === "all" || item.dataset.category === filter) {
      item.style.display = "";
    } else {
      item.style.display = "none";
    }
  }
  ;

    
})
    
}