function nextPage(page) {
 
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });
 
    document.getElementById('page' + page).classList.add('active');
 
    if (page === 2) {
        animateProgress();
    }
}
 
function animateProgress() {
 
    let percent = 0;
 
    let interval = setInterval(() => {
 
        percent++;
 
        document.getElementById("percent").innerHTML = percent + "%";
        document.getElementById("bar").style.width =
            Math.min(percent, 100) + "%";
 
        if (percent >= 120) {
            clearInterval(interval);
        }
 
    }, 20);
}
 
function createHeart() {
 
    let heart = document.createElement("div");
 
    heart.classList.add("heart");
 
    heart.innerHTML = "💖";
 
    heart.style.left = Math.random() * 100 + "vw";
 
    heart.style.fontSize = (20 + Math.random() * 20) + "px";
 
    document.body.appendChild(heart);
 
    setTimeout(() => {
        heart.remove();
    }, 8000);
}
 
setInterval(createHeart, 500);