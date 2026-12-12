const characters = {
    miles: ["MILES MORALES", "EARTH-1610"],
    gwen: ["GWEN STACY", "EARTH-65"],
    hobie: ["HOBIE BROWN", "EARTH-138"],
    miguel: ["MIGUEL O'HARA", "EARTH-928"],
};

function changeDimension(character) {
    document.body.className = character;
    document.getElementById("character-image").src = "assets/" + character + ".png";
    document.getElementById("character-name").textContent = characters[character][0];
    document.getElementById("universe").textContent = characters[character][1];
}