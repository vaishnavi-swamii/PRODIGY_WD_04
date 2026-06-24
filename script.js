// ==========================
// Loading Screen
// ==========================

window.addEventListener("load", () => {

const loader=document.getElementById("loader");

setTimeout(()=>{

loader.style.opacity="0";

loader.style.visibility="hidden";

},1200);

});

// ==========================
// Typing Effect
// ==========================

new Typed("#typing",{

strings:[

"Computer Engineering Student",

"Frontend Web Developer",

"Android Developer",

"Java Programmer",

"UI Designer"

],

typeSpeed:70,

backSpeed:40,

backDelay:1500,

loop:true

});

// ==========================
// Mobile Menu
// ==========================

const menuBtn=document.querySelector("#menu-btn");

const menu=document.querySelector("#menu");

menuBtn.onclick=()=>{

menu.classList.toggle("active");

};

// ==========================
// Dark Light Mode
// ==========================

const themeBtn=document.querySelector("#theme-btn");

themeBtn.onclick=()=>{

document.body.classList.toggle("light");

if(document.body.classList.contains("light")){

themeBtn.innerHTML="<i class='fas fa-sun'></i>";

}else{

themeBtn.innerHTML="<i class='fas fa-moon'></i>";

}

};

// ==========================
// Scroll Reveal
// ==========================

ScrollReveal({

distance:"80px",

duration:1800,

delay:150,

reset:false

});

ScrollReveal().reveal(".hero-left",{origin:"left"});

ScrollReveal().reveal(".hero-right",{origin:"right"});

ScrollReveal().reveal(".glass",{origin:"bottom"});

ScrollReveal().reveal(".skill",{interval:150});

ScrollReveal().reveal(".project",{interval:200});

ScrollReveal().reveal(".box",{interval:200});

ScrollReveal().reveal("form",{origin:"bottom"});

// ==========================
// Counter Animation
// ==========================

const counters=document.querySelectorAll(".count");

counters.forEach(counter=>{

const update=()=>{

const target=+counter.dataset.target;

const count=+counter.innerText;

const speed=40;

const inc=Math.ceil(target/speed);

if(count<target){

counter.innerText=count+inc;

setTimeout(update,30);

}else{

counter.innerText=target;

}

}

update();

});

// ==========================
// Active Navbar
// ==========================

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(sec=>{

const top=window.scrollY;

const offset=sec.offsetTop-150;

const height=sec.offsetHeight;

if(top>=offset && top<offset+height){

current=sec.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

// ==========================
// Back To Top
// ==========================

const topBtn=document.querySelector("#top");

window.onscroll=()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

}

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};



// ==========================
// Contact Form
// ==========================

const form=document.querySelector("#contact-form");

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thank you Vaishnavi! Your message has been sent.");

form.reset();

});

// ==========================
// Particles Background
// ==========================

tsParticles.load("particles-js",{

background:{color:"transparent"},

particles:{

number:{value:80},

color:{value:"#00ffff"},

links:{

enable:true,

distance:150,

color:"#00ffff",

opacity:.3

},

move:{

enable:true,

speed:2

},

size:{

value:3

},

opacity:{

value:.5

}

}

});