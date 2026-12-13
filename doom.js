
/* =========================================
   AVENGERS: DOOMSDAY
   THE DOOM EXPERIENCE
========================================= */


/* =========================================
   1. GET HTML ELEMENTS
========================================= */

const experience = document.getElementById("doom-experience");
const entryScreen = document.getElementById("doom-entry-screen");

const openButton = document.getElementById("doom-open");
const exitButton = document.getElementById("doom-exit");

const nextButton = document.getElementById("doom-next-button");
const previousButton = document.getElementById("doom-previous");

const restartButton = document.getElementById("doom-restart");

const soundButton = document.getElementById("doom-sound");
const audio = document.getElementById("doom-audio");

const chapterIndicator = document.querySelector(
    ".doom-chapter-indicator"
);

const progressBar = document.querySelector(
    ".doom-progress-bar"
);

const progressLabel = document.querySelector(
    ".doom-progress-label"
);


/* =========================================
   2. EXPERIENCE VARIABLES
========================================= */

const scenes = document.querySelectorAll(".doom-scene");

let currentChapter = 0;
let currentBeat = 0;

let soundEnabled = false;
let experienceStarted = false;

let totalBeats = 0;


/* Calculate total number of beats */

scenes.forEach(function (scene) {

    totalBeats += scene.querySelectorAll(".doom-beat").length;

});


/* =========================================
   3. GET BEATS FROM A CHAPTER
========================================= */

function getBeats(scene) {

    return scene.querySelectorAll(".doom-beat");

}


/* =========================================
   4. UPDATE CHAPTER INFORMATION
========================================= */

function updateChapterInformation() {

    if (chapterIndicator) {

        chapterIndicator.innerHTML =
            "CHAPTER <span>" +
            (currentChapter + 1) +
            "</span> / 07";

    }


    if (progressBar) {

        let completedBeats = 0;

        for (let i = 0; i < currentChapter; i++) {

            completedBeats += getBeats(scenes[i]).length;

        }

        completedBeats += currentBeat;

        let progress = (completedBeats / totalBeats) * 100;

        progressBar.style.width = progress + "%";

    }


    if (progressLabel) {

        progressLabel.textContent =
            "CHAPTER " + (currentChapter + 1) +
            " — THE DOOM EXPERIENCE";

    }

}


/* =========================================
   5. UPDATE NAVIGATION BUTTONS
========================================= */

function updateNavigationButtons() {

    const currentScene = scenes[currentChapter];

    const beats = getBeats(currentScene);

    const isFirstBeat =
        currentChapter === 0 && currentBeat === 0;

    const isLastBeat =
        currentChapter === scenes.length - 1 &&
        currentBeat === beats.length - 1;


    if (previousButton) {

        previousButton.disabled = isFirstBeat;

    }


    if (nextButton) {

        if (isLastBeat) {

            nextButton.textContent = "EXPERIENCE COMPLETE";
            nextButton.disabled = true;

        }

        else {

            nextButton.textContent = "CONTINUE";
            nextButton.disabled = false;

        }

    }

}


/* =========================================
   6. CLOSE LATVERIA INFORMATION
========================================= */

function closeDoomInformation() {

    const information = document.getElementById(
        "doom-information"
    );

    if (information) {

        information.classList.remove("active");

        information.setAttribute("aria-hidden", "true");

    }

}


/* =========================================
   7. RESET SCENE EFFECTS
========================================= */

function resetSceneEffects() {

    document.querySelectorAll(".stormbreaker-scene").forEach(
        function (scene) {

            scene.classList.remove("impact");

        }
    );


    document.querySelectorAll(".green-energy").forEach(
        function (energy) {

            energy.classList.remove("active");

        }
    );


    document.querySelectorAll(".multiverse-space").forEach(
        function (space) {

            space.classList.remove("converging");

        }
    );


    closeDoomInformation();

}


/* =========================================
   8. STORMBREAKER CINEMATIC EFFECT
========================================= */

function runStormbreakerEffect(scene) {

    const energy = scene.querySelector(".green-energy");

    const stage = scene.querySelector(".stormbreaker-stage");


    if (!energy || !stage) {

        return;

    }


    /*
       Small delay before the impact.
       This lets the confrontation image appear first.
    */

    setTimeout(function () {

        if (!scene.classList.contains("active")) {

            return;

        }

        scene.classList.add("impact");

        energy.classList.remove("active");

        /*
           Restart the energy animation.
        */

        void energy.offsetWidth;

        energy.classList.add("active");

    }, 800);

}


/* =========================================
   9. RUN EFFECTS FOR THE CURRENT SCENE
========================================= */

function runSceneEffects(scene) {

    resetSceneEffects();


    /* Stormbreaker confrontation */

    if (scene.classList.contains("stormbreaker-scene")) {

        runStormbreakerEffect(scene);

    }


    /* Multiverse scene */

    const multiverse = scene.querySelector(".multiverse-space");

    if (multiverse) {

        multiverse.classList.remove("converging");

    }
    if (currentChapter === 2 && currentBeat === 0) {
        playDoomVoice();
    }

}

function playDoomVoice() {
    const doomVoice = document.getElementById("doom-voice");

    if (!doomVoice) return;

    doomVoice.pause();
    doomVoice.currentTime = 0;

    doomVoice.play().catch(error => {
        console.log("Doom voice playback failed:", error);
    });
}

/* =========================================
   10. SHOW CURRENT BEAT
========================================= */

function showCurrentBeat() {

    if (!scenes.length) {

        console.error("No Doom scenes were found.");

        return;

    }


    const currentScene = scenes[currentChapter];

    if (!currentScene) {

        return;

    }


    /* Hide all chapters */

    scenes.forEach(function (scene) {

        scene.classList.remove("active");

        const beats = getBeats(scene);

        beats.forEach(function (beat) {

            beat.classList.remove("active");

        });

    });


    /* Show current chapter */

    currentScene.classList.add("active");


    /* Show current beat */

    const beats = getBeats(currentScene);

    const currentSceneBeat = beats[currentBeat];

    if (!currentSceneBeat) {

        return;

    }

    currentSceneBeat.classList.add("active");


    /* Update interface */

    updateChapterInformation();

    updateNavigationButtons();


    /* Run cinematic effects */

    runSceneEffects(currentSceneBeat);

}


/* =========================================
   11. MOVE TO NEXT BEAT
========================================= */

function nextBeat() {

    const currentScene = scenes[currentChapter];

    if (!currentScene) {

        return;

    }


    const beats = getBeats(currentScene);


    /* Move inside the current chapter */

    if (currentBeat < beats.length - 1) {

        currentBeat++;

    }

    /* Move to next chapter */

    else if (currentChapter < scenes.length - 1) {

        currentChapter++;

        currentBeat = 0;

    }

    else {

        return;

    }


    showCurrentBeat();

}


/* =========================================
   12. MOVE TO PREVIOUS BEAT
========================================= */

function previousBeat() {

    /* Move inside current chapter */

    if (currentBeat > 0) {

        currentBeat--;

    }

    /* Move to previous chapter */

    else if (currentChapter > 0) {

        currentChapter--;

        const previousScene = scenes[currentChapter];

        const previousBeats = getBeats(previousScene);

        currentBeat = previousBeats.length - 1;

    }

    else {

        return;

    }


    showCurrentBeat();

}


/* =========================================
   13. START EXPERIENCE
========================================= */

function startExperience() {

    currentChapter = 0;

    currentBeat = 0;

    experienceStarted = true;


    if (entryScreen) {

        entryScreen.classList.add("hidden");

    }


    if (experience) {

        experience.classList.add("active");

    }


    showCurrentBeat();

}


/* =========================================
   14. EXIT EXPERIENCE
========================================= */

function exitExperience() {

    if (experience) {

        experience.classList.remove("active");

    }


    if (entryScreen) {

        entryScreen.classList.remove("hidden");

    }


    if (audio) {

        audio.pause();

        audio.currentTime = 0;

    }


    soundEnabled = false;

    experienceStarted = false;


    if (soundButton) {

        soundButton.textContent = "SOUND: OFF";

    }


    resetSceneEffects();

}


/* =========================================
   15. RESTART EXPERIENCE
========================================= */

function restartExperience() {

    if (audio) {

        audio.pause();

        audio.currentTime = 0;

    }

    soundEnabled = false;

    if (soundButton) {

        soundButton.textContent = "SOUND: OFF";

    }

    startExperience();

}


/* =========================================
   16. BUTTON EVENTS
========================================= */

if (openButton) {

    openButton.addEventListener("click", function () {

        startExperience();

    });

}


if (exitButton) {

    exitButton.addEventListener("click", function () {

        exitExperience();

    });

}


if (nextButton) {

    nextButton.addEventListener("click", function () {

        nextBeat();

    });

}


if (previousButton) {

    previousButton.addEventListener("click", function () {

        previousBeat();

    });

}


if (restartButton) {

    restartButton.addEventListener("click", function () {

        restartExperience();

    });

}


/* =========================================
   17. KEYBOARD CONTROLS
========================================= */

document.addEventListener("keydown", function (event) {

    if (!experienceStarted) {

        return;

    }


    if (event.target.closest("button, a, input, textarea")) {

        return;

    }


    if (event.key === "ArrowRight") {

        nextBeat();

    }


    if (event.key === "ArrowLeft") {

        previousBeat();

    }


    if (event.key === "Escape") {

        exitExperience();

    }

});


/* =========================================
   18. SOUND CONTROL
========================================= */

if (soundButton) {

    soundButton.addEventListener("click", function () {

        if (!audio) {

            return;

        }


        if (!soundEnabled) {

            audio.volume = 0.35;

            const playPromise = audio.play();

            if (playPromise) {

                playPromise.then(function () {

                    soundEnabled = true;

                    soundButton.textContent = "SOUND: ON";

                }).catch(function () {

                    soundEnabled = false;

                    soundButton.textContent = "SOUND: OFF";

                    console.log("Audio could not be played.");

                });

            }

        }

        else {

            audio.pause();

            soundEnabled = false;

            soundButton.textContent = "SOUND: OFF";

        }

    });

}


/* =========================================
   19. LATVERIA DISCOVERY SYSTEM
========================================= */

const discoveryButtons = document.querySelectorAll(
    ".doom-discovery"
);

const informationPanel = document.getElementById(
    "doom-information"
);

const informationTitle = informationPanel
    ? informationPanel.querySelector("h2")
    : null;

const informationDescription = informationPanel
    ? informationPanel.querySelector("p:last-child")
    : null;

const informationClose = document.getElementById(
    "doom-info-close"
);

const discoveryCount = document.querySelector(
    ".doom-discovery-count"
);

let discoveredItems = [];


function updateDiscoveryCount() {

    if (discoveryCount) {

        discoveryCount.textContent =
            "DISCOVERED: " +
            discoveredItems.length +
            " / " +
            discoveryButtons.length;

    }

}


discoveryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const title = button.getAttribute("data-title");

        const description = button.getAttribute(
            "data-description"
        );


        /* Open information panel */

        if (informationPanel) {

            informationPanel.classList.add("active");

            informationPanel.setAttribute("aria-hidden", "false");

        }


        if (informationTitle) {

            informationTitle.textContent = title;

        }


        if (informationDescription) {

            informationDescription.textContent = description;

        }


        /* Add discovery to collection */

        if (!discoveredItems.includes(title)) {

            discoveredItems.push(title);

            button.classList.add("discovered");

            updateDiscoveryCount();

        }

    });

});


if (informationClose) {

    informationClose.addEventListener("click", function () {

        closeDoomInformation();

    });

}


updateDiscoveryCount();


/* =========================================
   20. MULTIVERSE CONVERGENCE
========================================= */

const universeButtons = document.querySelectorAll(
    "[data-converge]"
);


universeButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const multiverse = button.closest(".multiverse-space");

        if (!multiverse) {

            return;

        }


        multiverse.classList.toggle("converging");

    });

});


/* =========================================
   21. INCURSION ENGINE NAVIGATION
========================================= */

const incursionLinks = document.querySelectorAll(
    'a[href="index.html#incursion-engine"]'
);


incursionLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (audio) {

            audio.pause();

        }

    });

});


/* =========================================
   22. PARTICLE BACKGROUND
========================================= */

const particleCanvas = document.getElementById(
    "doom-particles"
);

const particleContext = particleCanvas
    ? particleCanvas.getContext("2d")
    : null;

let particles = [];

let particleAnimationFrame = null;


function resizeParticleCanvas() {

    if (!particleCanvas) {

        return;

    }


    particleCanvas.width = window.innerWidth;

    particleCanvas.height = window.innerHeight;

}


function createParticles() {

    particles = [];


    if (!particleCanvas) {

        return;

    }


    const particleCount = 35;


    for (let i = 0; i < particleCount; i++) {

        particles.push({

            x: Math.random() * particleCanvas.width,

            y: Math.random() * particleCanvas.height,

            size: Math.random() * 2 + 0.5,

            speed: Math.random() * 0.35 + 0.1,

            opacity: Math.random() * 0.5 + 0.1

        });

    }

}


function animateParticles() {

    if (!particleContext || !particleCanvas) {

        return;

    }


    particleContext.clearRect(
        0,
        0,
        particleCanvas.width,
        particleCanvas.height
    );


    if (experience && experience.classList.contains("active")) {

        particles.forEach(function (particle) {

            particle.y -= particle.speed;


            if (particle.y < 0) {

                particle.y = particleCanvas.height;

                particle.x = Math.random() * particleCanvas.width;

            }


            particleContext.beginPath();

            particleContext.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );

            particleContext.fillStyle =
                "rgba(90, 255, 130, " +
                particle.opacity +
                ")";

            particleContext.fill();

        });

    }


    particleAnimationFrame = requestAnimationFrame(
        animateParticles
    );

}


/* =========================================
   23. INITIALISE EXPERIENCE
========================================= */

function initialiseExperience() {

    resizeParticleCanvas();

    createParticles();

    showCurrentBeat();

    animateParticles();

}


window.addEventListener("resize", function () {

    resizeParticleCanvas();

    createParticles();

});


initialiseExperience();


console.log("DOOM EXPERIENCE INITIALISED");
