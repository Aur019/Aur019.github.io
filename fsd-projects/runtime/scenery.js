// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  moon: {
    imageUrl: "images/backgrounds/moon.png",
    loopWidth: 0,
    instances: [{ x: 1050, y: 135, width: 100, height: 100 }],
  },
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [
     { x: 150, width: 62.4, height: 187.2, speedX: -0.5 },
      { x: 240, width: 93.6, height: 249.6, speedX: -0.5 },
      { x: 600, width: 81.12, height: 259.2, speedX: -0.5 },
      { x: 800, width: 62.4, height: 143.52, speedX: -0.5 },
      { x: 1000, width: 99.84, height: 193.44, speedX: -0.5 },
    ]
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [
      { x: 100, width: 100, height: 235, speedX: -3 },
      { x: 450, width: 100, height: 235, speedX: -3 },
      { x: 850, width: 100, height: 235, speedX: -3 },
      { x: 1250, width: 100, height: 235, speedX: -3 }, 
    ]
  },
};
