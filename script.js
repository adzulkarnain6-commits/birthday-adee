const PASSWORD = "181206";

const login = document.getElementById("login");
const gift = document.getElementById("gift");
const ending = document.getElementById("ending");
const videoPage = document.getElementById("videoPage");

const password = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const giftBtn = document.getElementById("giftBtn");
const loveBtn = document.getElementById("loveBtn");
const error = document.getElementById("error");

const video = document.getElementById("video");

// Login
loginBtn.onclick = function(){

    if(password.value === PASSWORD){

        login.classList.add("hidden");
        gift.classList.remove("hidden");

    }else{

        error.innerHTML = "Password salah ❤️";

    }

};

// Buka hadiah
giftBtn.onclick = function(){

    gift.classList.add("hidden");

    videoPage.style.display = "flex";

    video.play();

};

// Setelah video selesai
video.onended = function(){

    videoPage.style.display = "none";

    ending.classList.remove("hidden");

};

// Tombol Love
loveBtn.onclick = function(){

    for(let i=0;i<50;i++){

        let heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = "❤️";

        heart.style.left = Math.random()*100+"vw";

        heart.style.animationDuration =
        (2+Math.random()*3)+"s";

        document.body.appendChild(heart);

        setTimeout(function(){

            heart.remove();

        },5000);

    }

};
