let y = 0;
let x = 0;

async function setup() {
  createCanvas(windowWidth, windowHeight);
  background(250, 243, 230)
  frameRate(20);

}

function draw() {
  
  noStroke();
  //on génère un nombre aléatoire
  let aleatoire = random(1);

  //En fonction du chiffre une couleur est choisie
  if (aleatoire < 0.25) {
    fill(255,0,0,70);
  } else if (aleatoire < 0.5) {
    fill(150,0,24,70);
  } else if (aleatoire < 0.75) {
    fill(112,66,20,70);
  } else {
    fill(46,62,115,70);
  }

  rect(x + random(-5, 5), y, 200, 30);
  y = y + 10;
   y = y + 30 + random(-5, 5);
  
  if (y > height) { // si y dépasse la hauteur
    x = x + 250; // on se décale vers la droite
    y = 0; // y est réinitialisé
    if (x > width) {
   background(250, 243, 230)
    x = 0;
    y = 10;
  }
  
}
}