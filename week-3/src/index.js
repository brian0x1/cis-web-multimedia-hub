import {
  Application,
  audio,
  loader,
  state
} from "melonjs";

import resources from "./resources.js";
import { startCanvasPacman } from "./scripts/canvas/pacman-canvas.js";
import TargetStage from "./scripts/stage/target-stage.js";
import "./index.css";

const loaderStatus = document.querySelector("#loader-status");
const assetStatus = document.querySelector("#asset-status");
const engineCoordinates = document.querySelector("#engine-coordinates");

const app = new Application(384, 384, {
  parent: "screen",
  scale: 1,
  backgroundColor: "#000000"
});

// melonJS 20 requires asynchronous application initialization.
await app.init();

// Prepare the browser audio system before loading sound resources.
audio.init("ogg");

// Register and asynchronously preload every resource from resources.js.
loaderStatus.textContent = "LOADING";
assetStatus.textContent = `Loading ${resources.length} registered assets…`;

try {
  await loader.preload(resources);

  loaderStatus.textContent = "LOADED";
  assetStatus.textContent =
    `${resources.length} assets loaded with zero exceptions.`;

  state.set(
    state.PLAY,
    new TargetStage((x, y) => {
      engineCoordinates.textContent =
        `Target X: ${x} px | Y: ${y} px`;
    })
  );

  state.change(state.PLAY);

  startCanvasPacman({
    canvas: document.querySelector("#pacman-canvas"),
    coordinatesElement: document.querySelector("#pacman-coordinates"),
    scoreElement: document.querySelector("#pacman-score"),
    stateElement: document.querySelector("#canvas-state"),
    onCollect: () => {
      audio.play("collect");
    }
  });
} catch (error) {
  loaderStatus.textContent = "ERROR";
  assetStatus.textContent = "An asset failed to load.";
  console.error("Preloader failure:", error);
}
