// let angle, aSpeed, r, g, b, d; 
// let waveBall1, waveBall2;
// let posX, posY;
// let balls = [];
// const MIN_D = 15;

// function setup() {
//   // Create a canvas that fills the entire browser window
//   createCanvas(windowWidth, windowHeight);

//   angleMode(DEGREES);
//   angle = 0;
//   aSpeed = 5;

//   posX = width/2;
//   posY = height/2;

//   // create objects -- need to be the name of the class
//   waveBall1 = new doubelBall(posX, posY);
//   waveBall2 = new doubelBall(random(width), random(height));
// }

// function draw() {
// background(90, 105, 157, 10);

// // first object
// d = sinMap(10, 50);
// r = sinMap(20, 255);
// g = sinMap(100, 250);
// b = sinMap(50, 200);

// waveBall1.display(r, g, b, d);
// waveBall1.update(4);
// waveBall1.keepInCanvas();


// // second object
// d = sinMap(50, 150);
// r = sinMap(100, 200);
// g = sinMap(50, 150);
// b = sinMap(200, 255);

// waveBall2.display(r, g, b, d);
// waveBall2.update(10);
// waveBall2.keepInCanvas();

// angle += aSpeed;


// // create two new balls when ball split
// for (let i = balls.length -1; i >= 0; i--){
//   let b = balls[i];

//   b.update(3);
//   b.display(b.r, b.g, b.b, b.d);
//   if (b.shouldSplit()){
//     balls.splice(i, 1); // remove the ball that hit the edge
//     let newD = b.d * .6; // new diameter is 60% of original
//     balls.push(new doubleBall(b.x, b.y));
//     ball[balls.length -1].d = newD;

//     balls.push(new doubleBall(b.x + random(-5, 5), b.y + random(-5, 5)));
//     balls[balls.length -1].d = newD;

// }






// //// ------------my functions ----------------------/////
// function sinMap(start2, stop2){

//   let myMap;
//   myMap = map(sin(angle), -1, 1, start2, stop2);

//   return myMap;

// }


let angle, aSpeed, r, g, b, d; 
let waveBall1, waveBall2;
let posX, posY;
let balls = [];      
const MIN_D = 15;
let bgR = 90, bgG = 105, bgB = 157;
let targetBgR = 90, targetBgG = 105, targetBgB = 157;

function setup() {
  createCanvas(windowWidth, windowHeight);

  angleMode(DEGREES);
  angle = 0;
  aSpeed = 5;

  posX = width / 2;
  posY = height / 2;

  // wave balls 
  waveBall1 = new doubelBall(posX, posY);
  waveBall2 = new doubelBall(random(width), random(height));

  // start with 1 splitting ball
  balls.push(new doubelBall(random(width), random(height)));
}

function draw() {
  
  // ease background toward target color
  bgR = lerp(bgR, targetBgR, 0.05);
  bgG = lerp(bgG, targetBgG, 0.05);
  bgB = lerp(bgB, targetBgB, 0.05);

  
  background(bgR, bgG, bgB, 10);


  // -------- FIRST OBJECT --------
  d = sinMap(10, 50);
  r = sinMap(20, 255);
  g = sinMap(100, 250);
  b = sinMap(50, 200);

  waveBall1.display(r, g, b, d);
  waveBall1.update(4);
  waveBall1.keepInCanvas();

  // -------- SECOND OBJECT --------
  d = sinMap(50, 150);
  r = sinMap(100, 200);
  g = sinMap(50, 150);
  b = sinMap(200, 255);

  waveBall2.display(r, g, b, d);
  waveBall2.update(10);
  waveBall2.keepInCanvas();

  angle += aSpeed;

  // -------- SPLITTING BALLS --------
  for (let i = balls.length - 1; i >= 0; i--) {
    let bObj = balls[i];

    bObj.update(3);
    bObj.display(bObj.r, bObj.g, bObj.b, bObj.d);

   if (bObj.shouldSplit()) {

    // change background to opposite color
    targetBgR = 255 - bObj.r;
    targetBgG = 255 - bObj.g;
    targetBgB = 255 - bObj.b;

    balls.splice(i, 1); // remove parent

    let childCount = floor(random(3, 6));  // 3 to 5 children

    for (let n = 0; n < childCount; n++) {

        let c = new doubelBall(
            bObj.x + random(-20, 20),
            bObj.y + random(-20, 20)
        );

        // fractal: shrink by random amount
        c.d = bObj.d * random(0.35, 0.75);

        // generational control
        c.generation = bObj.generation + 1;

        // chaotic color mutation
        c.r = mutateColor(bObj.r);
        c.g = mutateColor(bObj.g);
        c.b = mutateColor(bObj.b);

        // random new direction
        c.xDir = random(-2, 2);
        c.yDir = random(-2, 2);

        // slight spin/chaos
        c.x += sin(frameCount * random(0.1, 0.5)) * 3;
        c.y += cos(frameCount * random(0.1, 0.5)) * 3;

        // push into array
        balls.push(c);
    }
}

  }
}


// ----------- FUNCTIONS -----------

function sinMap(start2, stop2){
  return map(sin(angle), -1, 1, start2, stop2);
}

function mutateColor(v){
  return constrain(v + random(-30, 30), 0, 255);
}