/* ==========================================
   UNTUK ELENA ❤️
   script.js (Bagian 1)
========================================== */

const envelope = document.getElementById("envelope");
const typing = document.getElementById("typing");
const button = document.getElementById("loveBtn");
const ending = document.getElementById("ending");
const stars = document.getElementById("stars");

let opened = false;

/* ===============================
   MEMBUAT BINTANG
=============================== */

function createStars(){

    for(let i=0;i<120;i++){

        const star=document.createElement("div");

        star.className="star";

        const size=Math.random()*3+1;

        star.style.width=size+"px";
        star.style.height=size+"px";

        star.style.left=Math.random()*100+"vw";
        star.style.top=Math.random()*100+"vh";

        star.style.animationDelay=Math.random()*3+"s";

        stars.appendChild(star);

    }

}

createStars();


/* ===============================
   ISI SURAT
=============================== */

const text = `Hai Elena...

Aku tahu aku sudah membuatmu kecewa.

Aku benar-benar minta maaf atas semua
yang sudah terjadi.

Tidak ada alasan yang bisa membenarkan
kesalahanku.

Aku hanya ingin kamu tahu bahwa
aku benar-benar menyesal.

Terima kasih karena sudah hadir
di dalam hidupku.

Terima kasih karena sudah
menyayangiku.

Kalau kamu masih mau memberikan
aku kesempatan,

aku akan berusaha menjadi
pribadi yang lebih baik.

Aku ingin memperbaiki semuanya.

Aku sayang kamu.

❤️

- Excel`;


/* ===============================
   MEMBUKA AMPLOP
=============================== */

envelope.onclick=()=>{

if(opened) return;

opened=true;

envelope.classList.add("open");

explodeHearts();

setTimeout(typeWriter,800);

}


/* ===============================
   TYPEWRITER
=============================== */

function typeWriter(){

let i=0;

typing.innerHTML="";

const timer=setInterval(()=>{

typing.innerHTML+=text.charAt(i);

i++;

if(i>=text.length){

clearInterval(timer);

button.style.display="inline-block";

}

},35);

}


/* ===============================
   LEDAKAN HATI
=============================== */

function explodeHearts(){

for(let i=0;i<120;i++){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML=["❤️","💕","💖","💗"][Math.floor(Math.random()*4)];

heart.style.left="50%";
heart.style.top="50%";

heart.style.setProperty("--x",(Math.random()*700-350)+"px");

heart.style.setProperty("--y",(Math.random()*600-300)+"px");

heart.style.fontSize=(18+Math.random()*20)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},2500);

}

}
/* ==========================================
   BAGIAN TERAKHIR
========================================== */

/* ===============================
   TOMBOL MAAFKAN AKU
=============================== */

button.addEventListener("click", () => {

    // Ledakan hati besar
    for (let i = 0; i < 250; i++) {

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = ["❤️", "💖", "💕", "💗", "💘"][Math.floor(Math.random() * 5)];

        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = window.innerHeight + "px";

        heart.style.setProperty("--x", (Math.random() * 500 - 250) + "px");
        heart.style.setProperty("--y", (-Math.random() * 900 - 200) + "px");

        heart.style.fontSize = (18 + Math.random() * 28) + "px";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 3000);

    }

    // Transisi ke halaman penutup
    setTimeout(() => {

        ending.classList.add("show");

    }, 1800);

});


/* ===============================
   HATI MELAYANG
=============================== */

setInterval(() => {

    if (!opened) return;

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = ["❤️", "💕", "💖"][Math.floor(Math.random() * 3)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.top = "100vh";

    heart.style.setProperty("--x", (Math.random() * 80 - 40) + "px");

    heart.style.setProperty("--y", (-window.innerHeight - 200) + "px");

    heart.style.fontSize = (16 + Math.random() * 16) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 3500);

}, 500);


/* ===============================
   KLIK BINTANG
=============================== */

stars.addEventListener("click", (e) => {

    for (let i = 0; i < 12; i++) {

        const sparkle = document.createElement("div");

        sparkle.className = "heart";

        sparkle.innerHTML = "✨";

        sparkle.style.left = e.clientX + "px";
        sparkle.style.top = e.clientY + "px";

        sparkle.style.setProperty("--x", (Math.random() * 160 - 80) + "px");
        sparkle.style.setProperty("--y", (Math.random() * 160 - 80) + "px");

        sparkle.style.fontSize = (12 + Math.random() * 10) + "px";

        document.body.appendChild(sparkle);

        setTimeout(() => {

            sparkle.remove();

        }, 1500);

    }

});


/* ===============================
   UCAPAN DI CONSOLE
=============================== */

console.clear();

console.log("%c❤️ Untuk Elena ❤️",
"font-size:24px;color:#ff4d88;font-weight:bold;");

console.log("%cWebsite ini dibuat dengan penuh cinta oleh Excel.",
"font-size:16px;color:#ffffff;");