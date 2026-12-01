import {
  Renderable,
  Sprite,
  Stage,
  Text
} from "melonjs";

class PlatformerScene extends Renderable {
  constructor() {
    super(0, 0, 384, 384);
    this.anchorPoint.set(0, 0);
  }

  draw(renderer) {
    // Background
    renderer.setColor("#08112f");
    renderer.fillRect(0, 0, 384, 384);

    // Coordinate grid
    renderer.setColor("#111f50");

    for (let position = 0; position <= 384; position += 24) {
      renderer.fillRect(position, 0, 1, 384);
      renderer.fillRect(0, position, 384, 1);
    }

    // Platformer-style platforms
    renderer.setColor("#2146ff");
    renderer.fillRect(24, 310, 336, 28);
    renderer.fillRect(38, 232, 110, 18);
    renderer.fillRect(236, 232, 110, 18);
    renderer.fillRect(136, 162, 112, 18);

    // Platform highlights
    renderer.setColor("#68e8ff");
    renderer.fillRect(24, 310, 336, 4);
    renderer.fillRect(38, 232, 110, 3);
    renderer.fillRect(236, 232, 110, 3);
    renderer.fillRect(136, 162, 112, 3);

    // Target zone
    renderer.setColor("#ffe600");
    renderer.fillRect(174, 112, 36, 4);
  }
}

class MovingTarget extends Sprite {
  constructor(x, y, onMove) {
    super(x, y, {
      image: "melon-target"
    });

    this.anchorPoint.set(0.5, 0.5);
    this.scale(0.22, 0.22);
    this.minimumX = 70;
    this.maximumX = 314;
    this.direction = 1;
    this.speed = 0.085;
    this.onMove = onMove;
    this.alwaysUpdate = true;
  }

  update(deltaTime) {
    this.pos.x += this.speed * deltaTime * this.direction;

    if (this.pos.x >= this.maximumX) {
      this.pos.x = this.maximumX;
      this.direction = -1;
    } else if (this.pos.x <= this.minimumX) {
      this.pos.x = this.minimumX;
      this.direction = 1;
    }

    this.onMove(Math.round(this.pos.x), Math.round(this.pos.y));
    return true;
  }
}

export default class TargetStage extends Stage {
  constructor(onTargetMove) {
    super();
    this.onTargetMove = onTargetMove;
  }

  onResetEvent(app) {
    const title = new Text(192, 30, {
      font: "Arial",
      size: 18,
      fillStyle: "#ffffff",
      textAlign: "center",
      text: "MELONJS TARGET"
    });

    const subtitle = new Text(192, 58, {
      font: "Arial",
      size: 12,
      fillStyle: "#68e8ff",
      textAlign: "center",
      text: "ASYNC ASSETS LOADED"
    });

    app.world.addChild(new PlatformerScene(), 0);
    app.world.addChild(title, 1);
    app.world.addChild(subtitle, 1);

    app.world.addChild(
      new MovingTarget(70, 285, this.onTargetMove),
      2
    );
  }
}
