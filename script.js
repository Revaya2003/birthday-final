document.addEventListener("DOMContentLoaded", () => {

  const music = document.getElementById("music");
  const video = document.getElementById("myVideo");

  // OPENING TYPE
  let openMsg = "Hari ini bukan hari biasa...";
  let i = 0;

  function typeOpen() {
    if (i < openMsg.length) {
      document.getElementById("openingText").innerHTML += openMsg[i];
      i++;
      setTimeout(typeOpen, 50);
    }
  }

  document.getElementById("openingText").innerHTML = "";
  typeOpen();

  // MAIN TEXT
  let mainMsg = "Dunia beruntung hari ini, karena Alyaa Nata Cherry Waluyo lahir ❤️";
  let j = 0;

  function typeMain() {
    if (j < mainMsg.length) {
      document.getElementById("mainText").innerHTML += mainMsg[j];
      j++;
      setTimeout(typeMain, 40);
    }
  }

  // LOVE TEXT
  const loveList = [
    "Aku suka cara kamu ketawa",
    "Aku suka cara kamu peduli",
    "Aku suka cara kamu cerita mimpi random mu",
    "Aku suka keunikanmu wkwkw",
    "Aku suka semua hal kecil tentang kamu",
    "Aku beruntung :)"
  ];

  let loveIndex = 0;

  function nextLove() {
    document.getElementById("loveText").innerText = loveList[loveIndex];
    loveIndex = (loveIndex + 1) % loveList.length;
  }

  // MOOD
  function setMood(m) {
    let txt = "";

    if (m === "happy") txt = "Jangan berhenti senyum ya IYYEYYY ❤️";
    if (m === "tired") txt = "Istirahat, aku di sini aukhh aukhh 🤍";
    if (m === "sad") txt = "Kalau sedih, aku temenin awooo 🫶";

    document.getElementById("moodText").innerText = txt;
  }

  // AUDIO FADE
  let fadeInterval = null;
  music.volume = 0;

  function fadeIn(audio, duration = 2000) {
    clearInterval(fadeInterval);
    let step = 0.05;
    let interval = duration * step;

    fadeInterval = setInterval(() => {
      if (audio.volume < 1) {
        audio.volume = Math.min(audio.volume + step, 1);
      } else {
        clearInterval(fadeInterval);
      }
    }, interval);
  }

  function fadeOut(audio, duration = 2000) {
    clearInterval(fadeInterval);
    let step = 0.05;
    let interval = duration * step;

    fadeInterval = setInterval(() => {
      if (audio.volume > 0) {
        audio.volume = Math.max(audio.volume - step, 0);
      } else {
        audio.pause();
        clearInterval(fadeInterval);
      }
    }, interval);
  }

  // START
  window.start = function() {
    document.getElementById("opening").style.display = "none";
    document.getElementById("main").classList.remove("hidden");

    music.currentTime = 0;
    music.play();
    fadeIn(music, 2000);

    confetti();
    typeMain();
    nextLove();

    // ENDING (dipindah ke sini biar timing pas)
    setTimeout(() => {
      document.getElementById("ending").innerText =
        "Terima kasih sudah lahir di dunia ini ❤️";
    }, 8000);
  };

  // VIDEO CONTROL
  video.addEventListener("play", () => {
    fadeOut(music, 1500);
  });

  video.addEventListener("ended", () => {
    music.play();
    fadeIn(music, 2000);
  });

  // EASTER EGG
  document.addEventListener("keydown", (e) => {
    if (e.key === "L") alert("I love you ❤️");
  });

  // EXPORT
  window.nextLove = nextLove;
  window.setMood = setMood;

});