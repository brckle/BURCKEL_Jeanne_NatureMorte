let img, img2, img3, img4;
get(x,y,largeur,hauteur)

async function setup() {
createCanvas(windowWidth,windowHeight);
background(255,255,200)

  img = await loadImage("image/fleur rose.webp");
  img2 = await loadImage("image/fleur.webp");
  img3 = await loadImage("image/fleur rouge.png");
  img4 = await loadImage("image/brush.png");
 imageMode(CENTER);
 img.resize(600,600)
 img2.resize(800,800)
 img3.resize(1400,1000)
 img4.resize(120,120)

}

 let x = 0;
//  let nbrPixel = 20

function draw(){

let ecran = get(); 
 ecran.resize(width - random(600), 0); 
 image(ecran, width / 2, height / 2, width, height);
 //noSmooth(); 
//filter(THRESHOLD, 0.55);
filter(POSTERIZE, 50);

}

  for (let i = 0; i < 5; i++) {
    //let x = random(width);
    //let y = random(height);
  //  let dimension = 60;
  //  let frag = get(x, y, dimension, dimension);
   // image(frag, x, y);
    //image(frag, x + dimension / 2, y + dimension / 2);
  }
  noTint();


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
img.filter(GRAY);
blendMode(DIFFERENCE);
// img.filter(INVERT);
drawingContext.filter = 'contrast(200%)';
 translate(mouseX, mouseY);
rotate(random(360));
image(img,1,1);
pop();    
}

function dessin2() {

push();
// tint(50+random(200),random(100),50);
img2.filter(GRAY);
blendMode(DIFFERENCE);
 drawingContext.filter = 'contrast(200%)';
// img.filter(INVERT);
translate(mouseX, mouseY);
rotate(random(360));
image(img2,1,1);
pop();    
} 

function dessin3() {

push();
translate(mouseX, mouseY);
//tint(150);
img3.filter(GRAY);
blendMode(DIFFERENCE);
//img3.filter(INVERT);
rotate(random(360));
image(img3,1,1);
pop(); 
}
