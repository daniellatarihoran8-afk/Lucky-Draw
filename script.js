let daftarNomor = [];
const hasil = document.getElementById("hasil");
const riwayat = document.getElementById("pemenang");

// SOUND
const soundSpin = new Audio("soundd/sound undi.mp4");
const soundWin = new Audio("soundd/sound win.mp4");
const soundNatal = new Audio("soundd/sound natal.mp4");

soundSpin.loop = true;
soundNatal.loop = true;
soundNatal.volume = 0.8;

function mulai() {
    const jumlah = parseInt(document.getElementById("jumlah").value);
    if (!jumlah || jumlah <= 0) return alert("Masukkan jumlah nomor!");

    daftarNomor = [];
    for (let i = 1; i <= jumlah; i++) {
        daftarNomor.push(i);
    }

    riwayat.innerHTML = "";
    hasil.textContent = "---";

    soundNatal.play(); // 🎄 musik natal
}

function undi() {
    if (daftarNomor.length === 0) {
        alert("Nomor sudah habis!");
        return;
    }

    hasil.className = "loading";
    hasil.style.opacity = "0.4";

    soundSpin.volume = 0.5;
    soundSpin.currentTime = 0;
    soundSpin.play();

    let interval = 110;
    let durasi = 3000;

    const rolling = setInterval(() => {
        const r = Math.floor(Math.random() * daftarNomor.length);
        hasil.textContent = daftarNomor[r];
    }, interval);

    setTimeout(() => {
        clearInterval(rolling);
        soundSpin.pause();

        soundWin.currentTime = 0;
        soundWin.play();

        const index = Math.floor(Math.random() * daftarNomor.length);
        const nomor = daftarNomor.splice(index, 1)[0];

        hasil.textContent = nomor;
        hasil.className = "final";

        const li = document.createElement("li");
        li.textContent = "🎁 Nomor " + nomor;
        riwayat.prepend(li);
    }, durasi);
}

function reset() {
    daftarNomor = [];
    riwayat.innerHTML = "";
    hasil.textContent = "---";
    soundNatal.pause();
}
const natalContainer = document.getElementById("natal-container");
const natalEmoji = ["🎄", "❄️", "🎁", "⭐"];

function buatEmojiNatal() {
    const span = document.createElement("span");
    span.classList.add("natal-item");
    span.textContent = natalEmoji[Math.floor(Math.random() * natalEmoji.length)];

    span.style.left = Math.random() * 100 + "vw";
    span.style.animationDuration = (6 + Math.random() * 6) + "s";
    span.style.fontSize = (20 + Math.random() * 20) + "px";

    natalContainer.appendChild(span);

    setTimeout(() => {
        span.remove();
    }, 5000);
}

// munculin terus
setInterval(buatEmojiNatal, 400);
setInterval(() => {
    const emoji = document.createElement("span");
    emoji.innerText = ["🎄","❄️","🎁","⭐"][Math.floor(Math.random()*4)];
    emoji.style.left = Math.random() * window.innerWidth + "px";
    emoji.style.animationDuration = (3 + Math.random()*3) + "s";
    document.getElementById("natal-container").appendChild(emoji);

    setTimeout(() => emoji.remove(), 6000);
}, 500);

