
// =====================================
// SELECT HTML ELEMENTS
// =====================================

const revealBtn = document.getElementById("revealBtn");
const replayBtn = document.getElementById("replayBtn");

const flowerLayer = document.getElementById("flowerLayer");
const stemsLayer = document.getElementById("stems");

const SVG_NS = "http://www.w3.org/2000/svg";


// =====================================
// FLOWER ARRANGEMENT
// 35 ORIGINAL SVG FLOWERS
// =====================================

const flowers = [

    // TOP LAYER
    { type: "whitePlumeria", x: 300, y: 90, s: 0.85, r: 10 },
    { type: "pinkRose", x: 225, y: 125, s: 0.95, r: -10 },
    { type: "whiteRose", x: 375, y: 125, s: 0.95, r: 12 },
    { type: "pinkPlumeria", x: 155, y: 165, s: 0.85, r: -15 },
    { type: "pinkTulip", x: 265, y: 195, s: 0.90, r: -8 },
    { type: "whiteTulip", x: 340, y: 195, s: 0.90, r: 8 },
    { type: "redRose", x: 440, y: 170, s: 0.95, r: 10 },
    { type: "whitePlumeria", x: 475, y: 220, s: 0.85, r: -10 },

    // LEFT SIDE
    { type: "pinkRose", x: 100, y: 215, s: 0.95, r: -10 },
    { type: "whiteTulip", x: 145, y: 285, s: 0.85, r: -15 },
    { type: "redRose", x: 185, y: 240, s: 0.95, r: 12 },
    { type: "pinkPlumeria", x: 115, y: 285, s: 0.85, r: 5 },
    { type: "whiteRose", x: 205, y: 305, s: 0.90, r: -5 },
    { type: "pinkTulip", x: 205, y: 195, s: 0.80, r: -10 },

    // MIDDLE LAYER
    { type: "pinkTulip", x: 245, y: 215, s: 0.85, r: -5 },
    { type: "whitePlumeria", x: 270, y: 255, s: 0.95, r: 5 },
    { type: "redRose", x: 330, y: 255, s: 1.05, r: -5 },
    { type: "pinkRose", x: 395, y: 265, s: 1.0, r: 10 },
    { type: "whiteRose", x: 300, y: 310, s: 0.90, r: 5 },
    { type: "pinkPlumeria", x: 250, y: 295, s: 0.85, r: -10 },
    { type: "whiteTulip", x: 365, y: 210, s: 0.80, r: 8 },

    // RIGHT SIDE
    { type: "pinkTulip", x: 420, y: 290, s: 0.85, r: 12 },
    { type: "whiteTulip", x: 485, y: 300, s: 0.85, r: 15 },
    { type: "redRose", x: 505, y: 250, s: 0.90, r: -10 },
    { type: "pinkRose", x: 450, y: 325, s: 0.85, r: 5 },
    { type: "whitePlumeria", x: 475, y: 340, s: 0.80, r: -5 },

    // LOWER FILLING LAYER
    { type: "whitePlumeria", x: 155, y: 335, s: 0.80, r: 10 },
    { type: "pinkRose", x: 220, y: 345, s: 0.85, r: -10 },
    { type: "whiteRose", x: 280, y: 350, s: 0.85, r: 5 },
    { type: "redRose", x: 350, y: 345, s: 0.90, r: -8 },
    { type: "pinkPlumeria", x: 405, y: 340, s: 0.85, r: 12 },
    { type: "whiteTulip", x: 180, y: 335, s: 0.75, r: -10 },
    { type: "pinkTulip", x: 325, y: 345, s: 0.75, r: 5 },
    { type: "pinkRose", x: 390, y: 310, s: 0.85, r: -10 },
    { type: "whiteRose", x: 245, y: 260, s: 0.80, r: 8 }

];


// =====================================
// SVG ELEMENT HELPER
// =====================================

function createSVGElement(tag) {
    return document.createElementNS(SVG_NS, tag);
}


// =====================================
// CREATE FLOWER STEMS AND LEAVES
// =====================================

function createStems() {

    stemsLayer.innerHTML = "";

    // Create a separate stem for every flower
    flowers.forEach((flower, index) => {

        const stem = createSVGElement("path");

        const startX = 300 + (flower.x - 300) * 0.12;
        const startY = 445;

        const endX = flower.x;
        const endY = flower.y + 8;

        const controlX = (startX + endX) / 2;
        const controlY = (startY + endY) / 2 + 20;

        stem.setAttribute(
            "d",
            `M ${startX} ${startY}
             Q ${controlX} ${controlY}
             ${endX} ${endY}`
        );

        stem.style.animationDelay =
            (index * 0.025) + "s";

        stemsLayer.appendChild(stem);

    });


    // Decorative leaves
    const leaves = [

        "M265 355 Q170 280 145 320 Q190 370 265 355Z",
        "M335 355 Q425 275 460 315 Q410 370 335 355Z",

        "M250 315 Q155 245 145 280 Q195 325 250 315Z",
        "M355 310 Q440 230 465 270 Q420 325 355 310Z",

        "M275 390 Q205 350 185 385 Q230 420 275 390Z",
        "M330 390 Q400 345 435 380 Q390 425 330 390Z",

        "M220 285 Q145 240 125 260 Q160 300 220 285Z",
        "M385 280 Q460 225 480 255 Q445 300 385 280Z",

        "M285 335 Q230 290 205 315 Q245 355 285 335Z",
        "M345 335 Q395 290 425 315 Q385 355 345 335Z",

        "M270 405 Q220 380 210 405 Q245 430 270 405Z",
        "M335 405 Q385 375 405 400 Q375 430 335 405Z",

        "M200 365 Q130 330 120 360 Q155 390 200 365Z",
        "M400 365 Q475 325 485 355 Q450 395 400 365Z"

    ];

    leaves.forEach((pathData, index) => {

        const leaf = createSVGElement("path");

        leaf.setAttribute("d", pathData);
        leaf.setAttribute("class", "leaf");

        leaf.style.animationDelay =
            (0.8 + index * 0.07) + "s";

        stemsLayer.appendChild(leaf);

    });

}


// =====================================
// CREATE THE SVG FLOWERS
// =====================================

function createFlowers() {

    flowerLayer.innerHTML = "";

    flowers.forEach((flower, index) => {

        const group = createSVGElement("g");

        group.setAttribute("class", "flower");

        // Each flower blooms slightly after the previous one
        group.style.animationDelay =
            (1.7 + index * 0.12) + "s";

        const use = createSVGElement("use");

        use.setAttribute(
            "href",
            "#" + flower.type
        );

        use.setAttribute(
            "transform",
            `translate(${flower.x} ${flower.y})
             rotate(${flower.r})
             scale(${flower.s})`
        );

        group.appendChild(use);

        flowerLayer.appendChild(group);

    });

}


// =====================================
// CREATE FLOATING PETALS
// =====================================

function createPetals() {

    // Remove petals from the previous animation
    document.querySelectorAll(".petal").forEach(petal => {
        petal.remove();
    });

    const symbols = ["✿", "❀", "♡", "❁"];

    for (let i = 0; i < 25; i++) {

        const petal = document.createElement("span");

        petal.classList.add("petal");

        petal.innerText =
            symbols[Math.floor(Math.random() * symbols.length)];

        petal.style.left =
            Math.random() * 100 + "vw";

        petal.style.fontSize =
            (12 + Math.random() * 15) + "px";

        petal.style.setProperty(
            "--drift",
            (Math.random() * 200 - 100) + "px"
        );

        petal.style.animationDuration =
            (5 + Math.random() * 5) + "s";

        document.body.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, 11000);

    }

}


// =====================================
// REVEAL THE BOUQUET
// =====================================

function revealBouquet() {

    document.body.classList.remove("revealed");

    // Reset CSS animations
    void document.body.offsetWidth;

    document.body.classList.add("revealed");

    createPetals();

    revealBtn.innerText = "Your Bouquet is Ready ♡";

}


// =====================================
// REPLAY THE ANIMATION
// =====================================

function replayBouquet() {

    document.body.classList.remove("revealed");

    // Force animations to restart
    void document.body.offsetWidth;

    document.body.classList.add("revealed");

    createPetals();

    revealBtn.innerText = "Your Bouquet is Ready ♡";

}


// =====================================
// BUTTON EVENTS
// =====================================

revealBtn.addEventListener(
    "click",
    revealBouquet
);

replayBtn.addEventListener(
    "click",
    replayBouquet
);


// =====================================
// INITIALIZE THE BOUQUET
// =====================================

createStems();
createFlowers();


// =====================================
// VERIFY FLOWER COUNT
// =====================================

console.log(
    `Bouquet initialized with ${flowers.length} flowers.`
);
