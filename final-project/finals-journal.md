---
---

# Erica Galvez's Final Prototype Journal

## IDEATION

### THEMES OPTIONS
1. Childhood + Sef Identity--> Chosen
2. Love
3. Cultural (Philippines)
4. Card Deck (Combine with final for 214?)
5. Sports

## INSPIRATION

Heavily inspired by games such as: Life is Strange, Marie's Rom

![Screenshot from Google](journalimages/maxroom.jpg)
![Screenshot from Google](journalimages/chloeroom.webp)
![Screenshot from Google](journalimages/marieroom.jpg)

## Useful Links

Videos that helped me throughout my process.

### Inspiring
Videos found a long time ago in search for an assignment in college. (Youtube Folder Titled: CODING WITH P5: GENERAL FOLDER)

- [I made a first person shooter in p5js](https://www.youtube.com/watch?v=TUWqnysLM70&list=PLi2bWDU8Pd3hzqXFZp06W4wOwptEKf7qz)
- [Player Movement with Adjustable Follow Camera in p5js](https://www.youtube.com/watch?v=l-uSAAgztx4&list=PLi2bWDU8Pd3hzqXFZp06W4wOwptEKf7qz&index=10)
- [Eng I created a video game w p5.js coding for the first time! "The Dream Gallery" | p5.js beginner](https://www.youtube.com/watch?v=Ba8D6pMA1p8&list=PLi2bWDU8Pd3gUFVKf-uuVptEbY-UcUrpP)


### Tutorials
- [Loading Blender models into p5js workflow](https://www.youtube.com/watch?v=sFk55JGUTr4)
- [Demo 15 | p5.js | Loading Models](https://www.youtube.com/watch?v=YM2TK4_5yFc)
- [18.7: Loading OBJ Model - WebGL and p5.js Tutorial](https://www.youtube.com/watch?v=FUI7HEEz9B0&list=PLi2bWDU8Pd3gUFVKf-uuVptEbY-UcUrpP&index=13)
- [3D Transform Controls in p5js (p5-gizmo tutorial)](https://www.youtube.com/watch?v=jutGtBIE6kk&list=PLi2bWDU8Pd3gUFVKf-uuVptEbY-UcUrpP&index=12)
- [How to Code a 4D World from Scratch with P5js](https://www.youtube.com/watch?v=xl6N4HDnQHY&list=PLi2bWDU8Pd3iPkhiIGGQQfariM7UxKIzM&index=2)

## DOCUMENTATION/PROCESS

### WEEK 1 PROGRESS

#### First Blender Prototype

![Screenshot from Blender](journalimages/ogroom.png)

Last week, I spent my class time making this rough draft of a blender scene, which is meant to mimic my very own room at home. 

While I have had many ideas for this project (like the use of planet, and buildings sticking out like in the image below), I ultimately changed my mind. 

![Reference Image](journalimages/planet.png)

I find that working with the planet's overall shape would limit me a lot artistically and even possibly complicate things for me. Nonetheless, my vision for my final prototype is to create an interactive room, using webGL. While I've made a number of projects usings webGL in college for assignments, I am definitely challenging myself to see just what potential I have in creating things I find meaningful/beautiful which fit my artistic views (I mean this in a way that I often feel as if I dont translate my ideas for projects in a way that succesfully feels portfolio kind of material). 

I feel as though this project will be a fun yet difficult process for me, as it not only combines code, which I am excited to learn more and more about as I continue to make prototypes (for school or personal projects), but as well as 3D models. (ideally my own work) While I wouldnt say that I am the best at 3D modeling, I hope to learn a lot throughout the process of this singular, big prototype over the course of the next 4 weeks.

#### Testing Out in P5.js

![Screenshot from Blender](journalimages/p5firstload.png)

This screenshot demonstrates the aftermath of my first time loading in my blender scene using p5.js. Throughout my code, as well as my commits, it is clear that the process was definitely not an easy one. 

![Screenshot from Blender](journalimages/depth-example.png)

One issue that I kept coming across was this "camera clipping" sort of affect, where if I looked around the scene, certain parts of my model would no longer be drawn. It is still an issue I am trying to solve, but it reminded me of an effect that is also present when modeling in blender, using big spaces. It is called "depth", where after a certain amount of distance, parts of your model will be covered by this "gray" background.

![Screenshot from Blender](journalimages/p5loadfail.png)

In this screenshot, I tried fixing my scene as it was really dark, but failed to do so. Some of my issues lied in: lighting, modelling certain assets wrong(forgetting to recalculate normals), size and colors.

![Screenshot from Blender](journalimages/p5load1.png)

This screenshot is the aftermath of playing around with some of my code as well as reuploading my model a couple of times after fixing some issues.

#### Process in Blender

For the last few weeks, what I hadnt anticipated was how long it would take me to model the room I was gonna work in. 

![Screenshot from Blender](journalimages/room%20variations1.png)

This screenshot shows what my initial room looked like

![Screenshot from Blender](journalimages/roomvariations2.png)

I started testing out with a different look for my room, the first one felt too plain.

The images below showcase how my blender file appears as a whole (seperate models to the right, room variations on the left) along with a top view of the different variations.

![Screenshot from Blender](journalimages/topviewvariations.png)
![Screenshot from Blender](journalimages/sceneview.png)

The pictures below display the initial appearance of my room, which didnt not feel personal enough. (all models made personally here)

![Screenshot from Blender](journalimages/initialv1.png)
![Screenshot from Blender](journalimages/initialv2.png)
![Screenshot from Blender](journalimages/initialv3.png)
![Screenshot from Blender](journalimages/initialv4.png)
![Screenshot from Blender](journalimages/initialv5.png)

The images below are the most recent changes made, from a top/above view of the room.
![Screenshot from Blender](journalimages/aboveviewroom.png)
![Screenshot from Blender](journalimages/roomabove.png)

This screenshot is from different blender files where I am using models and assets that can be found [here](https://sketchfab.com/feed)
The reason I decided to switch from my own personal models to equally combining it with free, downloadable models online is because I wanted to save as much time as possible working on my code rather than obsessing over the actual scene itself.

![Screenshot from Blender](journalimages/loadingassets.png)
![Screenshot from Blender](journalimages/loadingassets1.png)

## Finished Blender Scene

A collection of the "finished" view of the room in blender

![Screenshot from Blender](journalimages/almost1.png)
![Screenshot from Blender](journalimages/almost2.png)
![Screenshot from Blender](journalimages/almost3.png)

In p5, colors appear a lot more different than they do in blender. I had to saturate and lower some of color values to match what I saw when loading in the project through the live server web of p5.

![Screenshot from Blender](journalimages/sat1.png)
![Screenshot from Blender](journalimages/sat2.png)

## Uploading to P5 Process

From here, my long, tiring process of uploading each model (either interactable, or non interactable, or in groups) into my project files. 

The screenshots below show the first few frames/structures of the blender space what will not be interacted with.
From here, I had FINALLY fixed that issue of "camera clipping", turns out it all lied in the way I was loading in my model in the first place, an element of code with "true" at the end (mind blurry, would have to check past commit messages/versions) was creating this weird effect. The room now is scaled and loaded in properly without that gray "depth".

![Screenshot from Blender](journalimages/load1.png)
![Screenshot from Blender](journalimages/load2.png)
![Screenshot from Blender](journalimages/load3.png)
![Screenshot from Blender](journalimages/load4.png)

An issue I'm still combatting: Image Displays
In blender, I had many of my screen or objects paired with an image texture like the tv, computer, gaming laptop, picture frames, which for some reason did not import properly in my scene.

This first screenshot shows me trying to debug the issue by commenting out the floors, walls, and ceiling of the scene, along with other things that may potentially be conflicting with the images or the model.

![Screenshot from Blender](journalimages/poster.png)

After a long while of confusion, I moved around the scene and realized, my images WERE being loaded and drawn, just not at the right place. I tried exporting the poster as individual faces through blender with the image texture, but to no avail. So I have left most things blank if they require a good amount of texture that would need each piece of the model to be imported individually. My hope is to continue to work on my scene but to go back, either recreate the models with just color to simplify my life or to just simply remove them.

![Screenshot from Blender](journalimages/posterissue.png)

The screenshots below showcase my progress of slowly imported my models into the 3D space.
![Screenshot from Blender](journalimages/prog1.png)
![Screenshot from Blender](journalimages/prog2.png)
![Screenshot from Blender](journalimages/prog3.png)

## The Appearance of my Project (Unfinished)

![Screenshot from Blender](journalimages/nearfinished.png)

Where the project stands as of December 1st, 2026.

## Progress Before Final Deadline

So, It's the final push for this project. Because I've spent a good amount of time on the models itself and making sure they appear properly in the room, I've decided with keeping as many of the working features I already had the day of the showcase (LAST IN PERSON CLASS)

Something that I've noticed and decided not to change is where the camera spawns the user (interacting with my project) in a weird area. The screenshot is typically what the screen displays once you first load the project in. I've decided to keep it that way, because it creates more of an element of surprise when people finally figure out their way to move and navigate around the room. (Gets them used to the controls and surprises them for what I've created in a 3D space)

![Screenshot from Blender](journalimages/intro.png)

Another issue I kept facing was when I had tried to fix some of my models. This was more of an error on my part in blender, and not in P5. Because colors project completely differently in P5 (Linear RGB), and Blender (Perceptual HSV), the colors projected on my scene would be way too dark or way too light, or the color would look weird under the lights. Below is an example with the gaming consoles and the fix that I settled for.

![Screenshot from Blender](journalimages/bugs.png)
![Screenshot from Blender](journalimages/fixe.png)

Another issue I kept coming across was the display of my images for the TV screen and the posters above my wall. In blender, they had images set with the model but for some reason I couldnt figure out why they didn't show up on P5.js after some digging (within blender), I realized their UV (basically what helps with how an image is displayed in blender) was wrong. the box was not positioned properly onto the image. Essentially, my images WERE loading. They just werent placed in the right place when I had set and created them for my TV + posters. I've now resolved that issue and the images below show how they display in my P5 scene now.

![Screenshot from Blender](journalimages/tvwork.png)
![Screenshot from Blender](journalimages/posterwork.png)

After all the bugs, fixes, the deleting and uploading of mulitple models + textures, I've finally finished my scene. I've added a good amount of new interactable objects along with their contexts and what they have to do with me as a person (relations to my childhood or my identity). The images below demonstrate how the scene now sits and the final version of my project. I had hoped to add music for more immersiveness but I figured my pc wouldnt take it well. (and I image the experience would be the same for those on less stronger computers)

# Final Version of my Scene

![Screenshot from Blender](journalimages/final1.png)
![Screenshot from Blender](journalimages/final2.png)
![Screenshot from Blender](journalimages/final3.png)

Where the project stands as of December 8, 2026. The finalized






