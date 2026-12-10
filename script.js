// PASSWORD
const PASSWORD = "181206";

// ELEMENT
const loginPage = document.getElementById("loginPage");
const loadingPage = document.getElementById("loadingPage");
const giftPage = document.getElementById("giftPage");
const videoPage = document.getElementById("videoPage");
const endingPage = document.getElementById("endingPage");

const typing = document.getElementById("typing");
const error = document.getElementById("error");

const music = document.getElementById("bgMusic");
const video = document.getElementById("video");


// ======================
// CEK PASSWORD
// ======================

function checkPassword(){

    const input = document.getElementById("password").value;

    if(input === PASSWORD){

        loginPage.style.display = "none";
        loadingPage.style.display = "flex";
        loadingPage.classList.add("fade");

        music.volume = 0.3;

        // browser kadang menolak autoplay
        music.play().catch(()=>{});

        typeText();

    }else{

        error.innerHTML = "❌ Password salah, coba ingat lagi ya 🤭";

        navigator.vibrate?.(200);

    }

}



// ======================
// EFEK MENGETIK
// ======================

const text =
"Selamat datang Ade ❤️\nAku punya hadiah kecil untukmu...";

let i = 0;

function typeText(){

    if(i < text.length){

        typing.innerHTML += text.charAt(i);

        i++;

        setTimeout(typeText,70);

    }else{

        setTimeout(()=>{

            loadingPage.style.display="none";

            giftPage.style.display="flex";

            giftPage.classList.add("fade");

        },1200);

    }

}



// ======================
// BUKA HADIAH
// ======================

function openGift(){

    giftPage.style.display="none";

    videoPage.style.display="flex";

    videoPage.classList.add("fade");

    music.pause();

    video.play();

}



// ======================
// VIDEO SELESAI
// ======================

video.onended = function(){

    videoPage.style.display="none";

    endingPage.style.display="flex";

    endingPage.classList.add("fade");

    heartRain();

}



// ======================
// HUJAN HATI
// ======================

function heartRain(){

    const container = document.getElementById("hearts");

    let total = 120;

    for(let i=0;i<total;i++){

        setTimeout(()=>{

            const heart = document.createElement("div");

            heart.className = "heart";

            heart.innerHTML = "❤️";

            heart.style.left = Math.random()*100+"vw";

            heart.style.fontSize =
            (18+Math.random()*30)+"px";

            heart.style.animationDuration =
            (3+Math.random()*4)+"s";

            container.appendChild(heart);

            setTimeout(()=>{

                heart.remove();

            },7000);

        },i*120);

    }

}



// ======================
// ENTER UNTUK LOGIN
// ======================

document
.getElementById("password")
.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        checkPassword();

    }

});




// ======================
// LOVE BERKALA
// ======================

setInterval(()=>{

    if(endingPage.style.display==="flex"){

        const heart=document.createElement("div");

        heart.className="heart";

        heart.innerHTML="❤️";

        heart.style.left=Math.random()*100+"vw";

        heart.style.fontSize=(20+Math.random()*25)+"px";

        heart.style.animationDuration=(4+Math.random()*3)+"s";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },7000);

    }

},300);
