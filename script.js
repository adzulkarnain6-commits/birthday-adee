// =======================
// PASSWORD
// =======================
const PASSWORD = "181206";

// =======================
// ELEMENT
// =======================
const login = document.getElementById("login");
const gift = document.getElementById("gift");
const videoPage = document.getElementById("videoPage");
const ending = document.getElementById("ending");

const passwordInput = document.getElementById("password");
const error = document.getElementById("error");

const btnLogin = document.getElementById("btnLogin");
const openGift = document.getElementById("openGift");
const loveBtn = document.getElementById("loveBtn");

const music = document.getElementById("music");
const video = document.getElementById("video");

// =======================
// LOGIN
// =======================
btnLogin.addEventListener("click", () => {

    if(passwordInput.value === PASSWORD){

        error.textContent = "";

        login.classList.add("hidden");
        gift.classList.remove("hidden");

        music.volume = 0.3;

        music.play().catch(()=>{});

    }else{

        error.textContent = "❌ Password salah, coba ingat lagi ya ❤️";

    }

});

// ENTER
passwordInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        btnLogin.click();

    }

});

// =======================
// BUKA HADIAH
// =======================
openGift.addEventListener("click", ()=>{

    gift.classList.add("hidden");

    videoPage.style.display = "flex";

    music.pause();

    video.play().catch(()=>{});

});

// =======================
// VIDEO SELESAI
// =======================
video.addEventListener("ended", ()=>{

    videoPage.style.display = "none";

    ending.classList.remove("hidden");

    heartRain();

});

// =======================
// LOVE BUTTON
// =======================
loveBtn.addEventListener("click", ()=>{

    heartRain();

});

// =======================
// HUJAN HATI
// =======================
function heartRain(){

    for(let i=0;i<80;i++){

        setTimeout(()=>{

            const heart = document.createElement("div");

            heart.className = "heart";

            heart.innerHTML = "❤️";

            heart.style.left = Math.random()*100+"vw";

            heart.style.fontSize =
            (20+Math.random()*20)+"px";

            heart.style.animationDuration =
            (3+Math.random()*3)+"s";

            document.body.appendChild(heart);

            setTimeout(()=>{

                heart.remove();

            },6000);

        },i*100);

    }

}
