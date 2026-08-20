// =========================
// PLAYERS
// =========================

let players = [
    {
        name: "Elena",
        score: 0,
        color: "#9B7EDE"
    },
    {
        name: "Pshlos",
        score: 0,
        color: "#72B7E8"
    },
    {
        name: "Olga",
        score: 0,
        color: "#7CCB9B"
    }
];

let currentPhrase = "";
let currentMood = "";


// =========================
// CHANGE SCREEN
// =========================

function showScreen(screenName) {

    let screens = document.querySelectorAll(".screen");

    screens.forEach(function(screen) {
        screen.style.display = "none";
    });

    let selectedScreen = document.getElementById(screenName);

    if (selectedScreen) {
        selectedScreen.style.display = "block";
    }

    if (screenName === "point") {
        createPlayerButtons();
    }
}


// =========================
// PHRASES
// =========================

function selectPhrase(phrase) {

    currentPhrase = phrase;

    document.getElementById("lastPhrase").innerHTML =
        "📢 " + phrase;
}


function goToPointScreen() {

    if (currentPhrase === "") {

        alert("Διάλεξε πρώτα μια ατάκα!");

        return;
    }

    document.getElementById("selectedPhrase").innerHTML =
        "📢 " + currentPhrase;

    showScreen("point");
}


// =========================
// PLAYER BUTTONS
// =========================

function createPlayerButtons() {

    let container =
        document.getElementById("playerButtons");

    container.innerHTML = "";

    players.forEach(function(player) {

        let button = document.createElement("button");

        button.className = "playerButton";

        button.innerHTML =
            "● " + player.name;

        button.style.backgroundColor =
            player.color;

        button.onclick = function() {

            addPoint(player);

        };

        container.appendChild(button);

    });
}


// =========================
// ADD POINT
// =========================

function addPoint(player) {

    player.score++;

    currentPhrase = "";

    showScreen("mood");
}


// =========================
// NEW PLAYER
// =========================

function showNewPlayerBox() {

    document.getElementById("newPlayerBox").style.display =
        "block";

    document.getElementById("newPlayerName").focus();
}


function addNewPlayer() {

    let input =
        document.getElementById("newPlayerName");

    let name =
        input.value.trim();


    if (name === "") {

        alert("Γράψε πρώτα το όνομα του παίκτη!");

        return;
    }


    // Δεν επιτρέπουμε ίδιο όνομα

    let exists = players.some(function(player) {

        return player.name.toLowerCase() === name.toLowerCase();

    });


    if (exists) {

        alert("Αυτός ο παίκτης υπάρχει ήδη!");

        return;
    }


    // Χρώματα για νέους παίκτες

    let colors = [
        "#F3A6B8",
        "#F2C66D",
        "#E58E9C",
        "#A8D8C0",
        "#F5B971",
        "#B5A7E8"
    ];


    let newColor =
        colors[(players.length - 3) % colors.length];


    players.push({

        name: name,

        score: 0,

        color: newColor

    });


    input.value = "";

    document.getElementById("newPlayerBox").style.display =
        "none";


    createPlayerButtons();
}


// =========================
// MOOD
// =========================

function selectMood(mood) {

    currentMood = mood;

    document.getElementById("currentMood").innerHTML =
        "Maria is feeling: " + mood;
}


// =========================
// SCORE
// =========================

function showScore() {

    let chart =
        document.getElementById("scoreChart");

    chart.innerHTML = "";


    let maxScore = 0;

    players.forEach(function(player) {

        if (player.score > maxScore) {
            maxScore = player.score;
        }

    });


    if (maxScore === 0) {
        maxScore = 1;
    }


    players.forEach(function(player) {

        let column =
            document.createElement("div");

        column.className =
            "chartPlayer";


        let number =
            document.createElement("div");

        number.className =
            "scoreNumber";

        number.innerHTML =
            player.score;


        let bar =
            document.createElement("div");

        bar.className =
            "bar";

        bar.style.backgroundColor =
            player.color;

        bar.style.height =
            (player.score / maxScore * 200) + "px";


        let name =
            document.createElement("p");

        name.innerHTML =
            player.name;


        column.appendChild(number);

        column.appendChild(bar);

        column.appendChild(name);

        chart.appendChild(column);

    });


    // =========================
    // WINNER
    // =========================

    let highest =
        Math.max.apply(
            null,
            players.map(function(player) {
                return player.score;
            })
        );


    let winners =
        players.filter(function(player) {

            return player.score === highest;

        });


    let winnerMessage =
        document.getElementById("winnerMessage");


    if (highest === 0) {

        winnerMessage.innerHTML =
            "Nobody has points yet!";

    }

    else if (winners.length === 1) {

        winnerMessage.innerHTML =
            "🏆 " +
            winners[0].name +
            " wins!";

    }

    else {

        winnerMessage.innerHTML =
            "🤝 It's a tie!";

    }


    showScreen("score");
}


// =========================
// START
// =========================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        showScreen("intro");

  
// =========================
// SERVICE WORKER
// =========================

if ("serviceWorker" in navigator) {

    window.addEventListener("load", function() {

        navigator.serviceWorker.register("./service-worker.js")

            .then(function() {

                console.log("Maria's Moment is ready! 💗");

            })

            .catch(function(error) {

                console.log(
                    "Service Worker error:",
                    error
                );

            });

    });

}
    }
);