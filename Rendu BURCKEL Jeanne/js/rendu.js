let img, img2, img3, img4;
get(x,y,largeur,hauteur)

async function setup() {
createCanvas(windowWidth,windowHeight);
background(0,0,0)

  img = await loadImage("image/crane cube.png");
  img2 = await loadImage("image/fleur cube.png");
  img3 = await loadImage("image/fruit cube.png");
  img4 = await loadImage("image/brush.png");
 imageMode(CENTER);
 img.resize(400,400)
 img2.resize(400,400)
 img3.resize(400,400)
 img4.resize(120,120)

}

 let x = 0;
//  let nbrPixel = 20

function draw(){
// drawingContext.filter = 'contrast(102%)';
 let ecran = get(); 
 ecran.resize(width - random(200), 0); 
 image(ecran, width / 2, height / 2, width, height);
 noSmooth(); 
filter(THRESHOLD, 0.55);
// filter(POSTERIZE, 20);
  for (let i = 0; i < 5; i++) {
    let x = random(width);
    let y = random(height);
    let dimension = 40;
    let frag = get(x, y, dimension, dimension);
    image(frag, x, y);
    image(frag, x + dimension / 2, y + dimension / 2);
  }
  noTint();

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
// tint(200,100,50);
//img.filter(GRAY);
// blendMode(DIFFERENCE);
// img.filter(INVERT);
rotate(random(360));
image(img3,1,1);
pop();    
}
