document.addEventListener("DOMContentLoaded", function () {
  AOS.init({
    duration: 1000,
    once: false, // biar animasi bisa diulang saat scroll
  });

  const urlParams = new URLSearchParams(window.location.search);
  const guest = urlParams.get("to");
  const guestNameElement = document.getElementById("guest-name");
  if (guest) {
    guestNameElement.textContent = decodeURIComponent(guest);
    guestNameElement.style.color = "#e63946";
  }

  const cover = document.getElementById("cover");
  const mainContent = document.getElementById("main-content");
  const openButton = document.getElementById("open-invitation");

  const audio = document.getElementById("background-music");
  const musicButton = document.getElementById("music-toggle-button");

  openButton.addEventListener("click", function () {
    cover.classList.add("hidden");
    mainContent.classList.add("show");

    setTimeout(() => {
      AOS.refreshHard(); // refresh biar AOS detect ulang elemen
    }, 600);

    startCountdown();
    audio.play();
    musicButton.classList.add("playing");
  });

  musicButton.addEventListener("click", function () {
    if (audio.paused) {
      audio.play();
      musicButton.classList.add("playing");
    } else {
      audio.pause();
      musicButton.classList.remove("playing");
    }
  });

  function startCountdown() {
    const countdownDate = new Date("Sep 11, 2025 13:00:00").getTime();
    const interval = setInterval(function () {
      const now = new Date().getTime();
      const distance = countdownDate - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      document.getElementById("days").innerText = String(days).padStart(2, "0");
      document.getElementById("hours").innerText = String(hours).padStart(
        2,
        "0"
      );
      document.getElementById("minutes").innerText = String(minutes).padStart(
        2,
        "0"
      );
      document.getElementById("seconds").innerText = String(seconds).padStart(
        2,
        "0"
      );

      if (distance < 0) {
        clearInterval(interval);
        document.getElementById("countdown").innerHTML =
          "<h4 class='text-center w-100'>Acara Telah Berlangsung</h4>";
      }
    }, 1000);
  }
});
