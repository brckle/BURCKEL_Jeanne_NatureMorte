let img, img2, img3, img4;
get(x,y,largeur,hauteur)

async function setup() {
createCanvas(windowWidth,windowHeight);
background(0,0,0)

  img = await loadImage("image/jenna.png");
  img2 = await loadImage("image/ryan.avif");
  img3 = await loadImage("image/tete.avif");
  img4 = await loadImage("image/brush.png");
 imageMode(CENTER);
 img.resize(1200,600)
 img2.resize(600,600)
 img3.resize(600,600)
 img4.resize(120,120)
}

 let x = 0;
//  let nbrPixel = 20

function draw(){
 for (let i = 0; i < 50; i++) {
  let x = random(width);
  let y = random(height);
  let dimension = 50;
  frag = get(x, y, dimension, dimension);
  noSmooth();
  let ecart = 1;
  image(frag, x + dimension/2 + random(-ecart, ecart), y + dimension/2 + random(-ecart, ecart));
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
// rotate(random(360));
drawingContext.filter = 'brightness(140%) contrast(170%)';
img.filter(POSTERIZE, 6);
tint(0,206,220)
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
img2.filter(POSTERIZE, 6);
// rotate(random(360));
tint(0,206,220)
drawingContext.filter = 'brightness(200%) contrast(150%)';
image(img2,1,1);
pop();    
} 

function dessin3() {

push();
translate(mouseX, mouseY);
// tint(200,100,50);
//img.filter(GRAY);
// blendMode(DIFFERENCE);
// img.filter(INVERT);
drawingContext.filter = 'brightness(170%) contrast(170%)';
img3.filter(POSTERIZE, 6);
tint(0,227,200)
image(img3,1,1);
pop();    
}
