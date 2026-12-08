let img, img2, img3, img4;

async function setup() {
createCanvas(windowWidth,windowHeight);
// background(100, 243, 230)
  img = await loadImage("image/skull.png");
  img2 = await loadImage("image/fleur.webp");
  img3 = await loadImage("image/orange.webp");
  img4 = await loadImage("image/brush.png");
 imageMode(CENTER);
 img.resize(400,400)
 img2.resize(600,600)
 img3.resize(600,600)
 img4.resize(120,120)
}

 let x = 0;
 let nbrPixel = 20

function draw(){
    // blendMode(LIGHTEST);
for (let i = 0; i <= nbrPixel; i++) {
// strokeWeight(random(30));
  push();
  tint(255, 255, 255,110);
  image(img4, random(width), random(height));
  pop();
  //point(random(width), random(height));
}
}

function mousePressed() { 
const choice = random();
if (choice < 1 / 3) {
  dessin();
} else if (choice < 2 / 3) {
  dessin2();
} else {
  dessin3();
}
}

function dessin() {

push();
// tint(random(200),100,50);
//img.filter(GRAY);
// blendMode(DIFFERENCE);
// img.filter(INVERT);
translate(mouseX, mouseY);
rotate(random(360));
image(img,1,1);
pop();    
}

function dessin2() {

push();
// tint(50+random(200),random(100),50);
//img.filter(GRAY);
// blendMode(DIFFERENCE);
// img.filter(INVERT);
translate(mouseX, mouseY);
rotate(random(360));
image(img2,1,1);
pop();    
} 

function dessin3() {

push();
translate(mouseX, mouseY);
// tint(random(200),random(200),50);
//img.filter(GRAY);
// blendMode(DIFFERENCE);
// img.filter(INVERT);
rotate(random(360));
image(img3,1,1);
pop();    
}
