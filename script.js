const characters = {
    miles: ["MILES MORALES", "EARTH-1610", "A young Spider-Man from Brooklyn discovering his own path as a hero."],
    gwen: ["GWEN STACY", "EARTH-65", "A drummer and superhero balancing friendship, responsibility, and her double life."],
    hobie: ["HOBIE BROWN", "EARTH-138", "A rebellious punk rocker who refuses to follow the rules."],
    miguel: ["MIGUEL O'HARA", "EARTH-928", "A futuristic Spider-Man determined to protect the multiverse."],
};

const comics = {
    miles: {
        first: "Ultimate Fallout #4 (2011)",
        firstCreators: "Brian Michael Bendis and Sara Pichelli",
        famous: "Ultimate Comics: Spider-Man (2011)",
        famousCreators: "Brian Michael Bendis",
        recent: "Miles Morales: Spider-Man #5 (2026)",
        recentCreators: "Bryan Hill"
    },

    gwen: {
        first: "Edge of Spider-Verse #2 (2014)",
        firstCreators: "Jason Latour and Robbi Rodriguez",
        famous: "Spider-Gwen #1 (2015)",
        famousCreators: "Jason Latour",
        recent: "All-New Spider-Gwen: The Ghost-Spider (2025)",
        recentCreators: "Stephanie Phillips"
    },

    hobie: {
        first: "The Amazing Spider-Man #10 (2014 series)",
        firstCreators: "Dan Slott and Olivier Coipel",
        famous: "Spider-Punk: Banned in D.C. (2022)",
        famousCreators: "Cody Ziglar",
        recent: "Spider-Punk: Arms Race (2024)",
        recentCreators: "Cody Ziglar"
    },

    miguel: {
        first: "The Amazing Spider-Man #365 (1992)",
        firstCreators: "Peter David and Rick Leonardi",
        famous: "Spider-Man 2099 #1 (1992)",
        famousCreators: "Peter David",
        recent: "Spider-Man 2099: Miguel O'Hara (2024)",
        recentCreators: "Steve Orlando"
    }
};

function changeDimension(character) {
    document.body.className = character;

    document.getElementById("character-image").src = "assets/" + character + ".png";
    document.getElementById("character-name").textContent = characters[character][0];
    document.getElementById("universe").textContent = characters[character][1];
    document.getElementById("description").textContent = characters[character][2];

    const comic = comics[character];

    document.getElementById("first-appearance").textContent = comic.first;
    document.getElementById("first-creators").textContent = comic.firstCreators;

    document.getElementById("famous-comic").textContent = comic.famous;
    document.getElementById("famous-creators").textContent = comic.famousCreators;

    document.getElementById("recent-comic").textContent = comic.recent;
    document.getElementById("recent-creators").textContent = comic.recentCreators;

    const panel = document.querySelector(".character-panel");
    panel.classList.remove("dimension-enter");
    void panel.offsetWidth;
    panel.classList.add("dimension-enter");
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

const challenges = [
    {
        question: "Click BLUE, not the blue button.",
        buttons: ["BLUE", "RED", "GREEN"],
        answer: 0
    },
    {
        question: "Click the middle button, regardless of what it says.",
        buttons: ["MIDDLE", "LEFT", "RIGHT"],
        answer: 1
    },
    {
        question: "Click the button that tells you to not click it.",
        buttons: ["CLICK ME", "CONTINUE", "DO NOT CLICK"],
        answer: 2
    },
    {
        question: "Click the button whose text matches its color.",
        buttons: ["GREEN", "BLUE", "RED"],
        answer: 1
    },
    {
        question: "Follow the instructions from the last stage.",
        buttons: ["RED", "GREEN", "BLUE"],
        answer: 0
    }
];

let currentStage = 0;

function loadChallenge() {
    const challenge = challenges[currentStage];

    document.getElementById("captcha-question").textContent = challenge.question;
    document.getElementById("captcha-stage").textContent = `STAGE ${currentStage + 1}/${challenges.length}`;

    const buttons = document.querySelectorAll(".captcha-buttons button");

    buttons.forEach((button, index) => {
        button.textContent = challenge.buttons[index];
    });
}

function checkAnswer(index) {
    if (index === challenges[currentStage].answer) {
        currentStage++;

        document.getElementById("captcha-message").textContent = "";

        if (currentStage === challenges.length) {
            document.getElementById("captcha-overlay").style.display = "none";
        } else {
            loadChallenge();
        }
    } else {
        currentStage = 0;

        document.getElementById("captcha-message").textContent = "Pay attention and READ!! >:("

        loadChallenge();
    }
}

function dragSpider(event) {
    event.dataTransfer.setData("text/plain", "travel-token");
}

function dropDimension(event, character) {
    event.preventDefault();
    const token = document.getElementById("travel-token");
    event.currentTarget.appendChild(token);
    changeDimension(character);
}