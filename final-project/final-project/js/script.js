/**
 * Whats her Story?
 * Erica Galvez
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
let roommoredetails;
let finaldetails; //blend file with more decorations (books, vinyls)

//FOR DECORATION
let postersframe;

let posterface1, poster1Texture;

let posterface2, poster2Texture;

let posterface3, poster3Texture;

let amp, ampTexture;
let guitaradds, guitaraddsTexture

let blindsandtable;


//Importing Models with textures
//RUGS
let rug1, rug2, rug3, rugTexture; //only used if the texture doesnt show

//INTERACTABLE MODELS
let carbed;
let skateboards;
let guitars;
let basketball;
let couch;
let guitarbass, guitarbassTexture;
let water1, water1Texture;
let water2, water2Texture;
let tv, tvface, tvTexture;
let ac;
let paperstacks;
let gaminglaptop;
let shinx, shinxTexture;
let cardboard;
let psone;
let pstwo;

//Becomes true once every model + image finishes loading
let loaded = false;

//INTERACTIVE FUNCTIONALITIES
let interactables = [];
let selectedIndex = -1 //which object is selected
let clicked = false; //becomes true when the user clicks on one of the models
let pressX = 0;
let pressY = 0;
let panel; //the box that holds the text
let bodyText; //paragraph/text inside the box

async function setup() {
    createCanvas(windowWidth, windowHeight, WEBGL);

    //(REMINDER IF STUCK)
    //await = found in loadModel() reference 
    //Essentially -> waits for the room .obj file to load, then stores it in "room"
    //IMPORTANT: (file path, file type) tells p5 what format to read to keep size + position of model

    //UNINTERACTABLE MODELS
    //GENERAL ROOM
    room = await loadModel("assets/noninteractable.obj", ".obj");
    roomdetails = await loadModel("assets/roomdetails.obj", ".obj");
    roommoredetails = await loadModel("assets/roommoredetails.obj", ".obj");
    finaldetails = await loadModel("assets/finaldetails.obj", ".obj");

    // DECORATION
    blindsandtable = await loadModel("assets/blindsandtable.obj", ".obj");

    // RUGS
    rug1 = await loadModel("assets/rug1.obj", ".obj");
    rug2 = await loadModel("assets/rug2.obj", ".obj");
    rug3 = await loadModel("assets/rug3.obj", ".obj");
    rugTexture = await loadImage("assets/Round_Rugs.png");

    //POSTERS
    postersframe = await loadModel("assets/postersframe.obj", ".obj");
    posterface1 = await loadModel("assets/posterface1.obj", ".obj");
    poster1Texture = await loadImage("assets/bleachposter.jpg");

    posterface2 = await loadModel("assets/posterface2.obj", ".obj");
    poster2Texture = await loadImage("assets/avatarposter.jpg");

    posterface3 = await loadModel("assets/posterface3.obj", ".obj");
    poster3Texture = await loadImage("assets/narutoposter.jpg");

    //INTERACTABLE MODELS
    carbed = await loadModel("assets/carbed.obj", ".obj");
    skateboards = await loadModel("assets/skateboards.obj", ".obj");
    guitars = await loadModel("assets/3guitars.obj", ".obj");
    basketball = await loadModel("assets/basketball.obj", ".obj");
    couch = await loadModel("assets/couch.obj", ".obj");
    guitarbass = await loadModel("assets/guitarbass.obj", ".obj");
    guitarbassTexture = await loadImage("assets/BassLP_Material_BaseColor.png");
    guitaradds = await loadModel("assets/guitaradds.obj", ".obj");
    guitaraddsTexture = await loadImage("assets/SceneLP_Scene_BaseColor.png");
    amp = await loadModel("assets/amp.obj", ".obj");
    ampTexture = await loadImage("assets/Comb_Comb_BaseColor.png");
    water1 = await loadModel("assets/water1.obj", ".obj");
    water1Texture = await loadImage("assets/Water_Cooler_BaseColor.png");
    water2 = await loadModel("assets/water2.obj", ".obj");
    water2Texture = await loadImage("assets/Big_Bottle_BaseColor.png");
    tv = await loadModel("assets/tv.obj", ".obj");
    tvface = await loadModel("assets/tvface.obj", ".obj");
    tvTexture = await loadImage("assets/tvscreen.jpg");
    ac = await loadModel("assets/acunit.obj", ".obj");
    paperstacks = await loadModel("assets/paperstacks.obj", ".obj");
    gaminglaptop = await loadModel("assets/gaminglaptop.obj", ".obj");
    shinx = await loadModel("assets/shinx.obj", ".obj");
    shinxTexture = await loadImage("assets/shinxtexture.png");
    cardboard = await loadModel("assets/cardboard.obj", ".obj");
    psone = await loadModel("assets/psone.obj", ".obj");
    pstwo = await loadModel("assets/pstwo.obj", ".obj");
    


    //This adds some sort of "Camera clipping"
    // It sets how close and how far things can be before the camera stops drawing them
    //In blender, there is a similar setting such as "Depth" which limits how much of a model you can see within your scene before it is "covered in grey" -> easier to visualize and shown in journal
    perspective(PI / 3, width / height, 1, 10000);
    buildInteractables();
    buildTextPanel();
    loaded = true; //means all models are ready and draW() can start drawing the models

}
//Building a list of everything a user can click.
function buildInteractables() {
    interactables = [
        // tex: null = texture image for model, null = none. model gets its colors from the blender file, but other WITH textures, is applied inside of draw()
        {
            model: carbed, tex: null,
            text: "I used to love my car bed. It was blue, but a lot less cooler than this one. I remember my parents telling me I cried when I had to get rid of it when we moved."
        },

        {
            model: skateboards, tex: null,
            text: "Skateboarding has been something that I've loved for years. When I was 12, I went out on a ride and thought I could ride out the hill. Yeah.. didn't work out and now I have a scar on my right knee from it."
        },

        {
            model: guitars, tex: null,
            text: "Music has always been the biggest thing in my life, I started learning the piano at 4 years old, but always thought the guitar was cooler, which I started learning at the age of 15."
        },

        {
            model: guitarbass, tex: guitarbassTexture,
            text: "I've always wanted to learn the bass. There was this joke in my family that if I REALLY wanted an electric guitar maybe it'd become the bassist for our family gatherings. (still has yet to happen)"
        },

        {
            model: couch, tex: null,
            text: "This couch was almost ALWAYS a couch bed. You'd take the covers off and BAM. A place for guests to sleep."
        },

        {
            model: amp, tex: ampTexture,
            text: "I actually have a much smaller amp than these ones, but I wish it was bigger. My neighbors would probably hate me though, (nurses working night shifts) so now I have to wear headphones when I pull out my electric guitar."
        },

        {
            model: tv, tex: null,
            text: "Ah yes, the good ol' tv. (Image is flipped due to the difference in P5's direction orientations vs Blender). Played a bunch of PS4 back when I was in highschool. I use it to play console, watch or play on my switch. Fun fact, when I was first introduced to Zelda, I was given the game Skyward Sword to play. Never knew there was a setting to set your controls to play it normally until I watched a walkthrough video after almost beating the game. "
        },

        {
            model: water1, tex: water1Texture,
            text: "The story behind this water dispenser is actually quite ironic. I had a habit of forgetting to drink water back when I was younger, so my dad got it thinking it would somewhat motivate me to drink more since I didnt have to go in the fridge to get the water pitcher. Yeah.. so now it stays in the kitchen since I was emptying the water tank too often on my own."
        },

        {
            model: paperstacks, tex: null,
            text: "Theres a whole section of my room where it's just a bunch of papers. Drawings from my students (I tutor math at the 6th grade level). Drafts, drawings of blender scenes that I would want to create in the future, and a bunch of papers from school. Basically my pile of creativity and education that just sits in my room. Studying is one of my favorite things to do, so I have a lot of papers that I just keep in my room."
        },

         {
            model: gaminglaptop, tex: null,
            text: "Fun fact, everything I do is on this gaming laptop. From my blender scenes, models, my homework, my games. Everything happens on this computer. I've considered getting a gaming PC like other people, but find it more convenient to be able to bring laptop to class so that I can work on my projects anywhere, through the same device. I think I'm on this computer more than I should be. Probably more than my phone."
        },

        {
            model: ac, tex: null,
            text: "I added this into my scene, but funny enough, I don't even have one in my room. For years, I've had the proposal of suggesting to put one in my room with my dad but we've never gotten around to doing it. My window is placed at a weird place. (Right above the front down of the apartment), so we've never gotten around to it or found a good alternative. In the summer, I just brace for the heat or stay somewhere that isn't my room."
        },

        {
            model: shinx, tex: shinxTexture,
            text: "My favorite Pokemon is Luxray, but its hard to find merch for him, so I've compromised with Shinx. I just personally think he's cool. Pokemon has been a huge part of my life growing up, and I have nearly every game or have played a good amount of the Pokemon games. Recently, I've been playing Pokemon Scarlet, and I have to say, I think it's one of the best Pokemon games I've played in a while. (minus the starter pokemons, feel they could have been better) I love the open world aspect of it, and the new Pokemon designs are really cool."
        },

        {
            model: cardboard, tex: null,
            text: "Since college, I've been using a lot of cardboard for my projects. So naturally, I gained the habit of collecting a good amount of them in my everyday life. I like to repurpose them and use them to my advantage for creative projects or for things at home. (For example, I created a box for my pokemon collections to sit in.) Cardboard is a really versatile material, which makes it easy to work with and relatively inexpensive."
        },

        {
            model: psone, tex: null,
            text: "I remember having this PlayStation 1 when I was younger. I remember not understanding what it was for and how the games worked through it. Thankfully, I had an older brother who was a nerd and a gamer, along with my dad who introduced us to the world of gaming. The nostalgia of those gaming sessions is something I hold very close to my heart & cherish a lot."
        },

        {
            model: pstwo, tex: null,
            text: "When the PlayStation 2 came out, I was so excited when my dad bought it. I remember spending hours playing games on it. An old basketball game (NBA Street), SSX, Ratchet and Clank, Sky Cooper and I LOVED Jax and Daxter. It was a great console for its time, and I still have some of the games from that era. All my other consoles dont stay in my room, mostly in the living room of my aparment or in my dad's room."
        },

        {
            model: basketball, tex: null,
            text: "In highschool, I was playing for my highschool team until I lost my love for playing the sport. A coach doing a little way too much and teammates with a lack of communication sucks. Still enjoy it though, was a big fan of Kyrie when I was younger."
        }
    ];
    for (const o of interactables) {
        findBox(o);
    }
}

//finds smallest box around a model (while checking its points, so that the sketch knows how big the object is and where it sits in my scene)
function findBox(o) {
    //reminder = o refers to "object", v = vertex/vertices
    //1x = smallest, 2x = biggest
    //Infinity = bigger than any real number
    // User later to draw an outline around the models and checks if they are clicked

    o.x1 = Infinity; o.x2 = -Infinity; //smallest + biggest x
    o.y1 = Infinity; o.y2 = -Infinity; //smallest + biggest y
    o.z1 = Infinity; o.z2 = -Infinity; //smallest + biggest z

    for (const v of o.model.vertices) {
        o.x1 = min(o.x1, v.x); o.x2 = max(o.x2, v.x);
        o.y1 = min(o.y1, v.y); o.y2 = max(o.y2, v.y);
        o.z1 = min(o.z1, v.z); o.z2 = max(o.z2, v.z);
    }
}

//Creates the text panel/box
//This part was a little confusing for me to figure out, until I realized I am working in a 3D space, so text() would not work since you are moving around in this space
//Feels like im coding in 211 (LOL)
function buildTextPanel() {
    panel = createDiv(""); //found in reference (DOM functions), also used in 211 HTML classes
    panel.position(24, windowHeight - 220);
    panel.style("width", "380px");
    panel.style("padding", "16px 20px");
    panel.style("background", "rgba(20, 20, 25, 0.9)");
    panel.style("color", "white");
    panel.style("font-family", "Arial, sans-serif");
    panel.style("border-radius", "10px");

    bodyText = createP("") //p5 reference
    bodyText.parent(panel); //puts the paragraph inside of the box

    panel.hide(); //panel stays hidden until the user clicks on an object
}

function updatePanel() {
    if (selectedIndex < 0) {
        panel.hide();
    } else {
        bodyText.html(interactables[selectedIndex].text); //yet another p5 reference with the save
        panel.show();
    }
}

/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background(30);
    if (!loaded) return; //skip drawing until the model has finished loading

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

    //if the user clicked the mouse, find out which object it was clicking on
    if (clicked) {
        clicked = false;
        selectedIndex = findClickedObject();
        updatePanel();
    }

    //LOADING MODELS

    //UNINTERACTABLE 
    //ROOM
    model(room);
    model(roomdetails);
    model(roommoredetails);
    model(finaldetails);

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

    //DECORATION
    model(blindsandtable);

    //POSTERS
    model(postersframe);

    push();
    texture(poster1Texture);
    model(posterface1);
    pop();

    push();
    texture(poster2Texture);
    model(posterface2);
    pop();

    push();
    texture(poster3Texture);
    model(posterface3);
    pop();

    //INTERACTABLE
    model(carbed);
    model(skateboards);
    model(guitars);
    model(tv);
    model(basketball);
    model(couch);
    model(ac);
    model(paperstacks);
    model(gaminglaptop);
    model(cardboard);
    model(psone);
    model(pstwo);

    push();
    model(tvface);
    texture(tvTexture);
    pop();

    push();
    texture(guitarbassTexture);
    model(guitarbass);
    pop();

    push();
    texture(guitaraddsTexture);
    model(guitaradds);
    pop();

    push();
    texture(ampTexture);
    model(amp);
    pop();

    push();
    texture(water1Texture);
    model(water1);
    pop();

    push();
    texture(water2Texture);
    model(water2);
    pop();

    push();
    texture(shinxTexture);
    model(shinx);
    pop();


    if (selectedIndex >= 0) {
        drawOutline(interactables[selectedIndex]);
    }

}
//This function creates the outline around the models for a better view of what you are interacting with in my scene
function drawOutline(o) {
    const padding = 0.05; //this makes it so that the box is slightly bigger than the object (blender)

    push();
    translate((o.x1 + o.x2) / 2, (o.y1 + o.y2) / 2, (o.z1 + o.z2) / 2); //move to the middle of the object
    noFill();
    stroke(255, 210, 60);
    strokeWeight(3);
    box(o.x2 - o.x1 + padding, o.y2 - o.y1 + padding, o.z2 - o.z1 + padding);
    pop();
}

//This function checks: which object is under the mouse rn? 
// Basically makes the object's "3D box" into a flat rectangle, then checks if the mouse is inside said rectangle
function findClickedObject() {
    //position in the interactbles list of the best match of what model clicked
    let best = -1;
    //the size of the best match's rectangle/outline (starts at infinity so that any real rectangle is smaller + replaces it)
    let bestArea = Infinity;
    for (let i = 0; i < interactables.length; i++) {
        const o = interactables[i];

        let left = Infinity
        let right = -Infinity
        let top = Infinity
        let bottom = -Infinity

        for (const x of [o.x1, o.x2]) {
            for (const y of [o.y1, o.y2]) {
                for (const z of [o.z1, o.z2]) {
                    //worldtoscreen (reference page) = converts 3D world coordinates to 2D
                    //bascially, turning a corner into a 2D screen position
                    const p = worldToScreen(x, y, z); //where this corner appears on screen

                    left = min(left, p.x);
                    right = max(right, p.x);
                    top = min(top, p.y);
                    bottom = max(bottom, p.y);
                }
            }
        }

        //checks: is the mouse inside this object's area on the screen?
        if (mouseX > left && mouseX < right && mouseY > top && mouseY < bottom) {
            const area = (right - left) * (bottom - top);
            if (area < bestArea) {
                bestArea = area;
                best = i;
            }
        }
    }
    return best; //-1 means nothing was clicked
}

function mousePressed() {
    pressX = mouseX;
    pressY = mouseY;
}

function mouseReleased() {
    //only count it as a click if the mouse barely moved (otherwise it means the user was dragging around the mouse to look around the scene)
    if (dist(mouseX, mouseY, pressX, pressY) < 5) {
        clicked = true;
    }
}

function keyPressed() {
    if (key === ESCAPE) {
        selectedIndex = -1;
        updatePanel();
    }
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    perspective(PI / 3, width / height, 1, 10000); //keeps the view from stretching after a resize
}