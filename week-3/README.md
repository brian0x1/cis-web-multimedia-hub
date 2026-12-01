# Week 3: Pac-Man Scratch, melonJS, and Platformer

This project bridges block-based Pac-Man logic with modular JavaScript and the melonJS game engine. It runs two rendering states side by side: an interactive HTML5 Canvas Pac-Man simulation and an animated melonJS platformer target workspace.

## Student

Brian Anaya

## Assignment Requirements Completed

- Official melonJS boilerplate workspace
- Local npm package environment
- Vite development server
- HTML5 Canvas Pac-Man renderer
- melonJS target renderer
- Live pixel and tile coordinate displays
- Asynchronous visual, font, and audio preloading
- Central `src/resources.js` asset registry
- Successful production build
- Zero npm audit vulnerabilities
- Responsive dual-panel interface

## Project Structure

```text
week-3/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── src/
    ├── index.js
    ├── index.css
    ├── resources.js
    ├── data/
    │   ├── fnt/
    │   ├── img/
    │   └── sfx/
    └── scripts/
        ├── canvas/
        │   └── pacman-canvas.js
        └── stage/
            └── target-stage.js


State 1: HTML5 Canvas Pac-Man 
The canvas rendered uses 2D array for the walls and pellet values so pac man moves on a grid using WASD and the interface demonstrates pixel coordinates, score and pellets.

State 2: melonJS Target Workspace

The melonJS renderer creates a platform styled scene and gives a target that moves accross a platform while the the coordinates get updated.

All assets are in src/resources.js and that contains the target iamges, font image and data, and the sounds.

The way to install and run it is through being on Terminal (using a mac for this) and running
"npm install"
"npm run dev"

And to run the production build is by typing 

"npm run build"


## Screencast

[Watch the terminal execution video ](evidence/week-3-screencast.mp4)
