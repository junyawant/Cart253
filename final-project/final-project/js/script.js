/**
 * Title of Project
 * Author Name
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/

//Setting up my variables
// let objects = [] //this loads my models (individual ones)
let room; //loading in the full room without individually imported objects yet)

//Testing out textures + how they import in my scene
let rug;
let rugTexture; //only used if the texture doesnt show
const USE_MANUAL_TEXTURE = false //change to true if the rug loads in white (without texture image)


async function setup() {
    createCanvas(windowWidth, windowHeight, WEBGL);
    //await = found in loadModel() reference (REMINDER IF STUCK)
    //Essentially -> waits for the room .obj file to load, then stores it in "room"
    room = await loadModel("assets/noninteractable.obj", true);
    rug = await loadModel("assets/rug1.obj", ".obj");
    rugTexture = await loadImage("assets/Round_Rugs.png");



    //This adds some sort of "Camera clipping"
    // It sets how close and how far things can be before the camera stops drawing them
    //In blender, there is a similar setting such as "Depth" which limits how much of a model you can see within your scene before it is "covered in grey" -> easier to visualize and shown in journal
    perspective(PI / 3, width / height, 1, 10000);

}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background(30);
    if (!room) return; //skip drawing until the model has finished loading
    if (!rug) return;

    orbitControl(); //allows me to drag, scroll, and pan around the 3D space
    ambientLight(60);
    directionalLight(170, 170, 170, 0, 1, 0);
    directionalLight(110, 110, 110, 1, 0.3, 0);
    directionalLight(110, 110, 110, -1, 0.3, 0);
    directionalLight(110, 110, 110, 0, 0.3, 1);
    directionalLight(110, 110, 110, 0, 0.3, -1);
    pointLight(255, 240, 220, 0, -150, 0);

    scale(100);
    rotateX(PI); //blender's orientation of up is p5's orientation of down, this makes it so that my room is now loaded in the wrong way (normal view of a room and not an upside down one)
    noStroke();  // In this 3D view, nostroke is used to turn off the outline that p5 draws by default around every triangle of a model
    // fill(200);
    model(room);

    if (USE_MANUAL_TEXTURE) {
        texture(rugTexture)
    }

    model(rug);
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}