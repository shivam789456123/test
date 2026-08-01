/*==========================================
      PREMIUM BIRTHDAY WEBSITE
          SCRIPT.JS PART - 1
==========================================*/

window.addEventListener("load", () => {

const loader = document.getElementById("loader");

setTimeout(() => {

loader.style.opacity = "0";

loader.style.pointerEvents = "none";

setTimeout(() => {

loader.style.display = "none";

},800);

},2500);

});

/*==========================================
           MUSIC CONTROLLER
==========================================*/

const music = document.getElementById("music");

const musicBtn = document.getElementById("musicBtn");

let musicPlaying = false;

musicBtn.addEventListener("click",()=>{

if(!musicPlaying){

music.play();

musicBtn.innerHTML="⏸ Pause Music";

musicPlaying=true;

}

else{

music.pause();

musicBtn.innerHTML="🎵 Play Music";

musicPlaying=false;

}

});

/*==========================================
        HERO BUTTON
==========================================*/

const startBtn=document.getElementById("startBtn");

startBtn.addEventListener("click",()=>{

document.querySelector(".intro").classList.add("show");

window.scrollTo({

top:window.innerHeight,

behavior:"smooth"

});

});

/*==========================================
          TYPING EFFECT
==========================================*/

const message=

`To My Beautiful Gol Gappa ❤️

Happy Birthday Aalu Ka Paratha (Rashi).

Every second with you becomes a beautiful memory.

Your smile is my favorite place.

Your happiness means everything to me.

I wish your life is filled with love,

success,

peace,

and endless smiles.

No matter what happens...

I will always pray for you.

Happy Birthday My Love ❤️`;

const typing=document.getElementById("typingText");

let i=0;

function typeText(){

if(i<message.length){

typing.innerHTML+=message.charAt(i);

i++;

setTimeout(typeText,45);

}

}

setTimeout(typeText,3000);

/*==========================================
         SCROLL REVEAL
==========================================*/

const hidden=document.querySelectorAll(".hidden");

function reveal(){

hidden.forEach(box=>{

const top=box.getBoundingClientRect().top;

const trigger=window.innerHeight-120;

if(top<trigger){

box.classList.add("show");

}

});

}

window.addEventListener("scroll",reveal);

reveal();

/*==========================================
      FLOATING HEARTS
==========================================*/

const heartContainer=document.getElementById("hearts");

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.style.left=Math.random()*100+"%";

heart.style.animationDuration=

6+Math.random()*5+"s";

heart.style.opacity=Math.random();

heart.style.transform=

`scale(${0.5+Math.random()*1.2}) rotate(45deg)`;

heartContainer.appendChild(heart);

setTimeout(()=>{

heart.remove();

},11000);

}

setInterval(createHeart,350);

/*==========================================
       MAGIC PARTICLES
==========================================*/

const particleContainer=document.getElementById("particles");

function particle(){

const dot=document.createElement("div");

dot.className="spark";

dot.style.left=Math.random()*100+"%";

dot.style.animationDuration=

4+Math.random()*4+"s";

particleContainer.appendChild(dot);

setTimeout(()=>{

dot.remove();

},8000);

}

setInterval(particle,180);

/*==========================================
        RANDOM STAR TWINKLE
==========================================*/

const stars=document.getElementById("stars");

for(let i=0;i<120;i++){

const s=document.createElement("span");

s.style.position="absolute";

s.style.width="2px";

s.style.height="2px";

s.style.background="white";

s.style.left=Math.random()*100+"%";

s.style.top=Math.random()*100+"%";

s.style.borderRadius="50%";

s.style.opacity=Math.random();

s.style.boxShadow="0 0 8px white";

s.style.animation=

`twinkle ${2+Math.random()*4}s infinite`;

stars.appendChild(s);

}

/*==========================================
      TWINKLE KEYFRAME
==========================================*/

const style=document.createElement("style");

style.innerHTML=`

@keyframes twinkle{

0%{

opacity:.2;

transform:scale(1);

}

50%{

opacity:1;

transform:scale(2);

}

100%{

opacity:.2;

transform:scale(1);

}

}

`;

document.head.appendChild(style);
/*==========================================
        SCRIPT.JS PART 2
==========================================*/

/*==========================================
        ROSE PETALS
==========================================*/

const petalContainer = document.getElementById("petals");

function createPetal(){

const petal=document.createElement("div");

petal.className="petal";

petal.style.left=Math.random()*100+"%";

petal.style.animationDuration=(8+Math.random()*5)+"s";

petal.style.opacity=(0.5+Math.random()*0.5);

petal.style.transform=`rotate(${Math.random()*360}deg)`;

petalContainer.appendChild(petal);

setTimeout(()=>{

petal.remove();

},13000);

}

setInterval(createPetal,300);

/*==========================================
        LIVE COUNTDOWN
==========================================*/

const birthday = new Date("August 06, 2026 00:00:00").getTime();

const dayBox=document.getElementById("days");
const hourBox=document.getElementById("hours");
const minuteBox=document.getElementById("minutes");
const secondBox=document.getElementById("seconds");

function updateCountdown(){

const now=new Date().getTime();

const distance=birthday-now;

if(distance<=0){

dayBox.innerHTML="00";
hourBox.innerHTML="00";
minuteBox.innerHTML="00";
secondBox.innerHTML="00";

return;

}

const days=Math.floor(distance/(1000*60*60*24));

const hours=Math.floor((distance%(1000*60*60*24))/(1000*60*60));

const minutes=Math.floor((distance%(1000*60*60))/(1000*60));

const seconds=Math.floor((distance%(1000*60))/1000);

dayBox.innerHTML=String(days).padStart(2,"0");
hourBox.innerHTML=String(hours).padStart(2,"0");
minuteBox.innerHTML=String(minutes).padStart(2,"0");
secondBox.innerHTML=String(seconds).padStart(2,"0");

}

updateCountdown();

setInterval(updateCountdown,1000);

/*==========================================
        PHOTO SLIDER
==========================================*/

const slides=document.querySelectorAll(".slider img");

let slideIndex=0;

function autoSlide(){

slides.forEach((img)=>{

img.style.display="none";

});

slideIndex++;

if(slideIndex>slides.length){

slideIndex=1;

}

slides[slideIndex-1].style.display="block";

}

if(slides.length>0){

autoSlide();

setInterval(autoSlide,3500);

}

/*==========================================
      LOVE LETTER FADE
==========================================*/

const letter=document.querySelector(".letter");

window.addEventListener("scroll",()=>{

if(!letter) return;

const pos=letter.getBoundingClientRect().top;

if(pos<window.innerHeight-150){

letter.style.transform="scale(1)";
letter.style.opacity="1";

}else{

letter.style.transform="scale(.9)";
letter.style.opacity=".4";

}

});

/*==========================================
      BUTTON RIPPLE EFFECT
==========================================*/

const buttons=document.querySelectorAll("button");

buttons.forEach(btn=>{

btn.addEventListener("click",(e)=>{

const circle=document.createElement("span");

const size=Math.max(btn.clientWidth,btn.clientHeight);

circle.style.width=size+"px";
circle.style.height=size+"px";

circle.style.left=e.offsetX-size/2+"px";
circle.style.top=e.offsetY-size/2+"px";

circle.classList.add("ripple");

btn.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});

/*==========================================
      CURSOR GLOW
==========================================*/

const glow=document.createElement("div");

glow.id="cursorGlow";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";

});
window.addEventListener("load", () => {

    music.volume = 0; // start silent

    music.play()
    .then(() => {

        musicPlaying = true;
        musicBtn.innerHTML = "⏸ Pause Music";

        // Smooth fade in
        let volume = 0;

        let fade = setInterval(() => {

            if(volume < 0.5){

                volume += 0.02;
                music.volume = volume;

            } else {

                clearInterval(fade);

            }

        }, 200);

    })
    .catch(() => {

        console.log("Autoplay blocked");

    });

});



// First click anywhere to start music if browser blocks autoplay

document.addEventListener("click", () => {

    if(!musicPlaying){

        music.play();

        musicPlaying = true;

        musicBtn.innerHTML="⏸ Pause Music";

    }

},{once:true});
window.addEventListener("load", () => {

    music.volume = 0.4;

    setTimeout(() => {

        music.play()
        .then(() => {

            musicPlaying = true;
            musicBtn.innerHTML = "⏸ Pause Music";

        })
        .catch(() => {

            console.log("Autoplay blocked");

        });

    }, 1000);

});
/*=========================
      GALLERY LIGHTBOX
=========================*/

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeLightbox = document.getElementById("closeLightbox");

slides.forEach(img=>{

img.addEventListener("click",()=>{

lightbox.classList.add("active");

lightboxImg.src = img.src;

});

});

closeLightbox.addEventListener("click",()=>{

lightbox.classList.remove("active");

});

lightbox.addEventListener("click",(e)=>{

if(e.target===lightbox){

lightbox.classList.remove("active");

}

});
/*=========================
      BLOW CANDLE
=========================*/

const wishBtn = document.getElementById("wishBtn");
const flame = document.querySelector(".flame");
const cake = document.querySelector(".cake-box");
const wishMessage = document.getElementById("wishMessage");

let candleBlown = false;

wishBtn.addEventListener("click", () => {

    if (candleBlown) return;

    candleBlown = true;

    // Flame off
    flame.style.opacity = "0";
    flame.style.transform = "scale(0)";

    // Cake bounce
    cake.animate(
        [
            { transform: "scale(1)" },
            { transform: "scale(1.06)" },
            { transform: "scale(1)" }
        ],
        {
            duration: 600,
            easing: "ease"
        }
    );
    wishMessage.classList.add("show");

wishBtn.innerHTML = "Wish Made 💖";

wishBtn.disabled = true;

wishBtn.style.opacity = ".6";

});
/*=====================
      GIFT
======================*/

const giftBtn = document.getElementById("giftBtn");
const giftBox = document.getElementById("giftBox");
const lid = document.querySelector(".lid");
const giftCard = document.getElementById("giftCard");

giftBtn.addEventListener("click",()=>{

giftBox.classList.add("shake");

setTimeout(()=>{

lid.classList.add("open");

giftCard.classList.add("show");

giftBtn.innerHTML="Opened ❤️";

giftBtn.disabled=true;

},1200);

});
/*=====================
      CELEBRATE FIREWORKS
======================*/

const fireBtn = document.getElementById("fireBtn");

if(!fireBtn) return;

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let fireworks = [];

function createFirework(){

    let x = Math.random() * canvas.width;
    let y = Math.random() * (canvas.height / 2);

    for(let i=0;i<70;i++){

        fireworks.push({
            x:x,
            y:y,
            dx:(Math.random()-0.5)*10,
            dy:(Math.random()-0.5)*10,
            life:100
        });

    }
}


function animateFireworks(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    fireworks.forEach((p,index)=>{

        ctx.beginPath();
        ctx.arc(p.x,p.y,3,0,Math.PI*2);
        ctx.fillStyle="white";
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;
        p.life--;

        if(p.life<=0){
            fireworks.splice(index,1);
        }

    });

    requestAnimationFrame(animateFireworks);

}

animateFireworks();


fireBtn.addEventListener("click",()=>{

    for(let i=0;i<6;i++){

        setTimeout(()=>{
            createFirework();
        },i*400);

    }

});
console.log("FIREWORK READY");

fireBtn.onclick = function(){
    alert("button working");
};
alert("JS chal rahi hai");