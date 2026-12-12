const player = document.querySelector(".clips-player video");
const clipTitle = document.querySelector("#current-clip-title");
const clipDescription = document.querySelector("#current-clip-description");
const clipButtons = Array.from(document.querySelectorAll(".clips-list button"));

player.addEventListener("contextmenu", (event) => event.preventDefault());

for (const button of clipButtons) {
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-pressed") === "true") {
      return;
    }

    player.pause();
    player.poster = `media/${button.dataset.file}.jpg`;
    player.src = `media/${button.dataset.file}.mp4?v=20261212`;
    player.load();

    clipTitle.textContent = button.querySelector(".clip-name").textContent;
    clipDescription.textContent = button.dataset.description;
    for (const option of clipButtons) {
      option.setAttribute("aria-pressed", String(option === button));
    }
  });
}
