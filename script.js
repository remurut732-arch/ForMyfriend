const music = document.getElementById("music");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    musicButton.textContent = "♫ Выключить музыку";
  } else {
    music.pause();
    musicButton.textContent = "♫ Включить музыку";
  }
});

const letterButton = document.getElementById("letterButton");
const letter = document.getElementById("letter");

letterButton.addEventListener("click", () => {
  letter.classList.toggle("hidden");

  letterButton.textContent = letter.classList.contains("hidden")
    ? "Открыть письмо"
    : "Закрыть письмо";
});

const viewer = document.getElementById("viewer");
const largePhoto = document.getElementById("largePhoto");

document.querySelectorAll(".photos img").forEach(photo => {
  photo.addEventListener("click", () => {
    largePhoto.src = photo.src;
    viewer.classList.remove("hidden");
  });
});

viewer.addEventListener("click", () => {
  viewer.classList.add("hidden");
});
