const characters = {
    miles: ["MILES MORALES", "EARTH-1610", "Miles Morales is a young Spider-Man from Brooklyn who gains extraordinary abilities after being bitten by a radioactive spider. Balancing school, family, friendships, and his responsibilities as a superhero, Miles struggles to find his own identity while living up to the legacy of Spider-Man. With his unique powers of invisibility and bioelectricity, artistic creativity, and determination, Miles proves that being a hero isn't about following someone else's story -- it's about writing your own."],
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