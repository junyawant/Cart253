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

//NON INTERACTABLE MODELS
//Models without texture (just color)
// let objects = [] //this loads my models (individual ones)

//FOR GENERAL ROOM
let room; //blend file with just the walls, furniture, roof, floor
let roomdetails; //blend file with decorations

//FOR DECORATION
let poster1;
let posterface1;
let poster1Texture;

let poster2;
let posterface2;
let poster2Texture;

let poster3;
let posterface3;
let poster3Texture;


//Importing Models with textures
//RUGS
let rug1;
let rug2;
let rug3;
let rugTexture; //only used if the texture doesnt show

//INTERACTABLE MODELS
let carbed;
let skateboards;

async function setup() {
    createCanvas(windowWidth, windowHeight, WEBGL);

    //(REMINDER IF STUCK)
    //await = found in loadModel() reference 
    //Essentially -> waits for the room .obj file to load, then stores it in "room"
    //IMPORTANT: (file path, file type) tells p5 what format to read to keep size + position of model

    //UNINTERACTABLE MODELS
    room = await loadModel("assets/noninteractable.obj", ".obj");
    roomdetails = await loadModel("assets/roomdetailsnoninteract.obj", ".obj");
    rug1 = await loadModel("assets/rug1.obj", ".obj");
    rug2 = await loadModel("assets/rug2.obj", ".obj");
    rug3 = await loadModel("assets/rug3.obj", ".obj");
    rugTexture = await loadImage("assets/Round_Rugs.png");

    //POSTERS
    poster1 = await loadModel("assets/poster1.obj", ".obj");
    posterface1 = await loadModel("assets/poster1face.obj", ".obj");
    poster1Texture = await loadImage("assets/bleachposter.jpg");

    poster2 = await loadModel("assets/poster2.obj", ".obj");
    posterface2 = await loadModel("assets/poster2face.obj", ".obj");
    poster2Texture = await loadImage("assets/avatarposter.jpg");

    poster3 = await loadModel("assets/poster3.obj", ".obj");
    posterface3 = await loadModel("assets/poster3face.obj", ".obj");
    poster3Texture = await loadImage("assets/narutoposter.jpg");

    //INTERACTABLE MODELS
    carbed = await loadModel("assets/carbed.obj", ".obj");
    skateboards = await loadModel("assets/skateboards.obj", ".obj");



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
    if (!rug1) return;
    if (!rug2) return;
    if (!rug3) return;
    if (!roomdetails) return;
    if (!carbed) return;
    if (!skateboards) return;
    if (!poster1) return;
    if (!poster2) return;
    if (!poster3) return;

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
    
    //LOADING MODELS

    //UNINTERACTABLE 
    //ROOM
    // model(room);
    // model(roomdetails);

    //FLOOR RUGS
    model(rug1);

    push();
    texture(rugTexture);
    model(rug2);
    pop();

    push();
    texture(rugTexture);
    model(rug3);
    pop();

    //POSTERS
    model(poster1);
    model(poster2);
    model(poster3);

    push();
    model(posterface1);
    texture(poster1Texture)
    pop();

    push();
    model(posterface2);
    texture(poster2Texture)
    pop();

    push();
    model(posterface3);
    texture(poster3Texture)
    pop();
    
    //INTERACTABLE
    model(carbed);
    model(skateboards);

}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}