//variables
let sky, path, hills, trees, treesLeft, moon, willow, clouds, mush1, mush2, mush3, stream1;
let cloudX = 0
let cloudX2 = -330
let cloudX3 = -660

function preload() {
//image preloads
sky = loadImage("/assets/nightsky.png");
path = loadImage ("/assets/path.jpg");
hills = loadImage ("/assets/hills.png");
trees = loadImage ("/assets/trees.png");
moon = loadImage ("/assets/moon.png");
willow = loadImage ("/assets/willow.png");
clouds = loadImage ("/assets/clouds.png");
mush1 = loadImage ("/assets/mushroom1.png");
mush2 = loadImage ("/assets/mushroom2.png");
mush3 = loadImage ("/assets/mushroom3.png");
stream1 = loadImage ("/assets/stream1.png");
treesLeft = loadImage ("/assets/treesLeft.png"); 

//sound preloads 
  wind = loadSound('/sounds/wind.mp3');
  chime = loadSound('/sounds/chimes.mp3');
  birds = loadSound('/sounds/birds.mp3');
  owl = loadSound('/sounds/owl.mp3');
  magic = loadSound('/sounds/magic.mp3');
  water = loadSound('/sounds/water.mp3');
  mushroom = loadSound('/sounds/mushroom.mp3');

}

function setup() {
//containing all the buttons in my canvas, so that images do not overflow. done with help of chatGPT (original code in References section)
let canvasContainer = createDiv();
canvasContainer.style('position', 'relative');
canvasContainer.style('width', '600px');
canvasContainer.style('height', '450px');
canvasContainer.style('overflow', 'hidden'); // hides anything outside

//create canvas inside the container
 let cnv = createCanvas(600, 450);
cnv.parent(canvasContainer);
  
//create Slider
  magicSlider = createSlider(0, 1, 0.4, 0.1);
  magicSlider.position(20, 410);
  magicSlider.size(200);

//play background music continuously with loop, setting initial volume
  magic.loop();
  magic.setVolume(0.1);
  
//adding the wind sound when you click on the moving clouds 
  clouds1Button = createImg('/assets/clouds.png', 'clouds');
    clouds1Button.parent(canvasContainer);
  clouds1Button.size(300, 150); 
  clouds1Button.position(cloudX, 10); 
  clouds1Button.mousePressed(() => {
    if (!wind.isPlaying()) {
      wind.play();
    }  
  });
  
  clouds2Button = createImg('/assets/clouds.png', 'clouds');
    clouds2Button.parent(canvasContainer);
  clouds2Button.size(300, 150); 
  clouds2Button.position(cloudX2, 10); 
  clouds2Button.mousePressed(() => {
    if (!wind.isPlaying()) {
      wind.play();
    }
  });
  
  clouds3Button = createImg('/assets/clouds.png', 'clouds');
    clouds3Button.parent(canvasContainer);
  clouds3Button.size(300, 150); 
  clouds3Button.position(cloudX3, 10); 
  clouds3Button.mousePressed(() => {
    if (!wind.isPlaying()) {
      wind.play();
    }
  });
  
//bird sounds when you click on trees and willows
  willow1Button = createImg('/assets/willow.png', 'willow1');
      willow1Button.parent(canvasContainer); //keep buttons inside canvas
  willow1Button.size(200, 200); 
  willow1Button.position(350, 88); 
  willow1Button.mousePressed(() => {
    if (!birds.isPlaying()) {
      birds.play();
    }
  });
  
  willow2Button = createImg('/assets/willow.png', 'willow2');
      willow2Button.parent(canvasContainer); //keep buttons inside canvas
  willow2Button.size(200, 200); 
  willow2Button.position(36, 98); 
  willow2Button.mousePressed(() => {
    if (!birds.isPlaying()) {
      birds.play();
    }
  });
  
  treesButton = createImg('/assets/trees.png', 'trees');
      treesButton.parent(canvasContainer); //keep buttons inside canvas
  treesButton.size(600, 400); 
  treesButton.position(0, 90); 
  treesButton.mousePressed(() => {
    if (!birds.isPlaying()) {
      birds.play();
    }
  });
  
  treesLButton = createImg('/assets/treesLeft.png', 'treesLeft');
      treesLButton.parent(canvasContainer); //keep buttons inside canvas
  treesLButton.size(300, 100); 
  treesLButton.position(-10, 200); 
  treesLButton.mousePressed(() => {
    if (!birds.isPlaying()) {
      birds.play();
    }
  });
  
//chime sound when you click on portal
  portalButton = createImg('/assets/path.jpg', 'path');
    portalButton.parent(canvasContainer); //keep buttons inside canvas
  //used chapGPT to fix problem of willow/tree buttons being on top of portal button in ".style" lines
  portalButton.style('opacity', '0'); 
  portalButton.style('cursor', 'pointer');
  portalButton.size(200, 200); 
  portalButton.position(200, 125); 
  portalButton.mousePressed(() => {
    if (!chime.isPlaying()) {
      chime.play();
    }
  });
  
//draw the hills
  hillsButton = createImg('/assets/hills.png', 'hills');
       hillsButton.parent(canvasContainer); //keep buttons inside canvas
  hillsButton.size(600, 400); 
  hillsButton.position(0, 200); 

//owl sound when you click on moon
  moonButton = createImg('/assets/moon.png', 'moon');
        moonButton.parent(canvasContainer); //keep buttons inside canvas
  moonButton.size(70, 70); 
  moonButton.position(40, 20); 
  moonButton.mousePressed(() => {
    if (!owl.isPlaying()) {
      owl.play();
    }
  });
 
//water sound when you click on stream
  waterButton = createImg('/assets/stream1.png', 'stream1');
      waterButton.parent(canvasContainer); //keep buttons inside canvas
  waterButton.size(300, 300); 
  waterButton.position(300, 310); 
  waterButton.mousePressed(() => {
    if (!water.isPlaying()) {
      water.play();
    }
    setTimeout(() => { //used ChatGPT to figure out how to stop sounds after a certain amount of time
      water.stop();
    }, 4000);
  });
  
//bug sounds when you click on mushrooms
  mush1Button = createImg('/assets/mushroom1.png', 'mush1');
    mush1Button.parent(canvasContainer); //keep buttons inside canvas (used chatGPT)
  mush1Button.size(40, 40); 
  mush1Button.position(20, 300); 
  mush1Button.mousePressed(() => {
    if (!mushroom.isPlaying()) {
      mushroom.play();
    }
    setTimeout(() => { //used ChatGPT to figure out how to stop sounds after a certain amount of time
      mushroom.stop();
    }, 2000);
  });
  
  mush2Button = createImg('/assets/mushroom2.png', 'mush2');
      mush2Button.parent(canvasContainer); //keep buttons inside canvas
  mush2Button.size(60, 65); 
  mush2Button.position(500, 300); 
  mush2Button.mousePressed(() => {
    if (!mushroom.isPlaying()) {
      mushroom.play();
    }
    setTimeout(() => {
      mushroom.stop();
    }, 2000);
  });
  
  mush3Button = createImg('/assets/mushroom3.png', 'mush3');
        mush3Button.parent(canvasContainer); //keep buttons inside canvas
  mush3Button.size(30, 30); 
  mush3Button.position(550, 240); 
  mush3Button.mousePressed(() => {
    if (!mushroom.isPlaying()) {
      mushroom.play();
    }
     setTimeout(() => {
      mushroom.stop();
    }, 2000);
  });
  
 
}

function draw() {
  background("rgb(22,65,32)");

//create the collage scene by loasing all images with correct size/position
  image(sky, 0, 0, 600, 400);
  image(path, 200, 125, 200, 200);
  image(clouds, cloudX, 10, 300, 150);
  image(clouds, cloudX2, 10, 300, 150);
  image(clouds, cloudX3, 10, 300, 150);
  image(willow, 350, 88, 200, 200);
  image(willow, 36, 98, 200, 200);
  image(treesLeft, -10, 200, 300, 100);
  image(trees, 0, 90, 600, 400);
  image(hills, 0, 200, 600, 400);
  image(moon, 40, 20, 70, 70);
  image(mush1, 20, 300, 40, 40);
  image(mush2, 500, 300, 60, 65);
  image(mush3, 550, 240, 30, 30);
  image(stream1, 300, 310, 300, 300);

//move the clouds across the screen continuously, using increment operators
   cloudX = cloudX + 0.8
  if (cloudX > 600) {
  cloudX = -330; 
}
  cloudX2 = cloudX2 + 0.8
  if (cloudX2 > 600) {
  cloudX2 = -330; 
}
   cloudX3 = cloudX3 + 0.8
  if (cloudX3 > 600) {
  cloudX3 = -330; 
}
  
//making sure the cloud buttons move along with the original images
  //help from chatGPT to understand how to make sure buttons moved on top of images
clouds1Button.position(cloudX, 10);
clouds2Button.position(cloudX2, 10);
clouds3Button.position(cloudX3, 10);
  
  
//slider to control volume of magical background song
 let volumeLevel = magicSlider.value() / 10; 
  magic.setVolume(volumeLevel);  
}

//Picture Refererences
  // background night sky: https://www.reddit.com/r/Calgary/comments/6k6pm3/less_than_an_hour_out_of_town_on_a_clear_moonless/
  // treesLeft: https://www.pinterest.com/pin/548102217164083612/
  // trees: https://www.pinterest.com/pin/361413938837397280/
  // willow: https://www.pinterest.com/pin/862157922388032715/
  // mush1: https://www.pinterest.com/pin/662803270143903663/
  // mush2: https://www.pinterest.com/pin/519039925796919652/
  // mush3: https://www.pinterest.com/pin/718676053041241939
  // hills: https://www.pinterest.com/pin/750553094129360863/
  // stream1: https://www.pinterest.com/pin/306033737190451896/
  // path:https://www.reddit.com/r/MostBeautiful/comments/kfs9pp/beautiful_forest_path_in_england/
  // clouds: pinterest (i lost the exact pin)
  // moon: https://www.pinterest.com/pin/3166662231554345/


//chaptGPT References
// canvas container:
  // To keep them visually cropped and aligned with your scene, you can wrap your canvas and buttons inside a container div that has the same size and hides overflow. 
    // let canvasContainer = createDiv();
    // canvasContainer.style('position', 'relative');
    // canvasContainer.style('width', '600px');
    // canvasContainer.style('height', '400px');
    // canvasContainer.style('overflow', 'hidden'); // hides anything outside
  // let cnv = createCanvas(600, 400);
  // cnv.parent(canvasContainer);
  // For each createImg(), add:
    // cloudsButton.parent(canvasContainer);

//making sure cloud buttons move properly
    // Inside draw(), just update their positions:
      // move button positions too
        // clouds1Button.position(cloudX, 10);
        // clouds2Button.position(cloudX2, 10);
        // clouds3Button.position(cloudX3, 10);

// making a transparent button to make sure portal button can be clicked:
    // portalButton.style('opacity', '0');
    // portalButton.style('cursor', 'pointer');