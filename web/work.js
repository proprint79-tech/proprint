/*=========================================
Loading Screen
=========================================*/

window.addEventListener("load", () => {

const loader = document.getElementById("loader");

setTimeout(() => {

loader.classList.add("hide");

setTimeout(() => {

loader.style.display = "none";

},700);

},1800);

});


/*=========================================
Dark Mode
=========================================*/

const themeBtn = document.getElementById("themeBtn");

const savedTheme = localStorage.getItem("theme");

if(savedTheme === "dark"){

document.body.classList.add("dark");

themeBtn.innerHTML = "☀️";

}

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

themeBtn.innerHTML="☀️";

localStorage.setItem("theme","dark");

}

else{

themeBtn.innerHTML="🌙";

localStorage.setItem("theme","light");

}

});


/*=========================================
Scroll Animation
=========================================*/

const cards = document.querySelectorAll(".card");

const videos = document.querySelectorAll(".video-grid video");

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:0.2
});

cards.forEach(card=>observer.observe(card));

videos.forEach(video=>observer.observe(video));


/*=========================================
Hover Effect
=========================================*/

cards.forEach(card=>{

card.addEventListener("mousemove",()=>{

card.style.transform="translateY(-12px) scale(1.02)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0) scale(1)";

});

});


/*=========================================
Active Menu
=========================================*/

const links = document.querySelectorAll("nav a");

links.forEach(link=>{

link.addEventListener("click",()=>{

links.forEach(item=>item.classList.remove("active"));

link.classList.add("active");

});

});


/*=========================================
Videos Auto Pause
=========================================*/

const allVideos = document.querySelectorAll("video");

allVideos.forEach(video=>{

video.addEventListener("play",()=>{

allVideos.forEach(v=>{

if(v!==video){

v.pause();

}

});

});

});


/*=========================================
Smooth Reveal
=========================================*/

const revealElements = document.querySelectorAll(".title,.gallery,.videos,footer");

const revealObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

revealElements.forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(60px)";

el.style.transition="1s";

revealObserver.observe(el);

});