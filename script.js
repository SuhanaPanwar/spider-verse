const characters = {
    miles: ["MILES MORALES", "EARTH-1610", "A young Spider-Man from Brooklyn discovering his own path as a hero."],
    gwen: ["GWEN STACY", "EARTH-65", "A drummer and superhero balancing friendship, responsibility, and her double life."],
    hobie: ["HOBIE BROWN", "EARTH-138", "A rebellious punk rocker who refuses to follow the rules."],
    miguel: ["MIGUEL O'HARA", "EARTH-928", "A futuristic Spider-Man determined to protect the multiverse."],
};

function changeDimension(character) {
    document.body.className = character;

    document.getElementById("character-image").src = "assets/" + character + ".png";
    document.getElementById("character-name").textContent = characters[character][0];
    document.getElementById("universe").textContent = characters[character][1];
    document.getElementById("description").textContent = characters[character][2];

    const panel = document.querySelector(".character-panel");
    panel.classList.remove("dimension-enter");
    void panel.offsetWidth;
    panel.classList.add("dimension-enter")
}

const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");

function toggleMusic() {
    if (music.paused) {
        music.play();
        musicBtn.textContent = "Music: ON";
    } else {
        music.pause();
        musicBtn.textContent = "Music: OFF";
    }
}