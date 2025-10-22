// Sesión 2 — boceto en blanco
// PASO 4: pega aquí el código de tu sketch exportado desde editor.p5js.org
// (o escribe tu propio setup/draw desde cero).
// Ejemplo mínimo (coméntalo al pegar el tuyo):
/*
// function setup(){
//   const cont = document.getElementById('contenedor-p5');
  // Si no quieres usar contenedor, basta con createCanvas(600,400);
  const ancho = 600;
  const alto  = 400;
  const lienzo = createCanvas(ancho, alto);
  // lienzo.parent('contenedor-p5'); // usa esta línea si quieres insertar el canvas en el div
  background(240);
}

function draw(){
  ellipse(mouseX, mouseY, 30, 30);
}
*/

let borrarFondo = true // limpia cada frame
let usarColorA = true // alternar colores

function setup() {
  createCanvas(1000, 600);
  background(121, 102, 147); //cambio a rojo
  noStroke();//sin borde
}

function draw() {
  if(borrarFondo) background(121, 102, 147) //limpia o no
  //elegir color simple A/B
  if(usarColorA){
    fill(0)
  } else {
  fill(150)
}
 ellipse(mouseX, mouseY, 30, 20); 
}

function mousePressed(){
  usarColorA = !usarColorA

}

function keyPressed(){
  if(key == 'b'|| key == 'B'){
    borrarFondo = !borrarFondo
  }
}

