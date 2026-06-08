// Array to hold the comic page images
let comicPages = [];
// Track the current left-page index (always starts at 0)
let currentPage = 0; 

function preload() {
  // Every page needs its own unique index number counting up from 0
  comicPages[0] = loadImage('cover.jpg');
  comicPages[1] = loadImage('1-2.jpg');
  comicPages[2] = loadImage('3-4.jpg');
  comicPages[3] = loadImage('5-6.jpg');
  
  comicPages[4] = loadImage('7-8.jpg');
  comicPages[5] = loadImage('9-10.jpg');
  comicPages[6] = loadImage('11-12.jpg');
  comicPages[7] = loadImage('13-14.jpg');
  
  comicPages[8] = loadImage('15-16.jpg');
  comicPages[9] = loadImage('17-18.jpg');
  comicPages[10] = loadImage('19-20.jpg');
 
  
 
}

function setup() {
  // Canvas size is doubled horizontally to fit two 500x700 pages side-by-side (1000x700)
  createCanvas(1000, 600);
  imageMode(CORNER); 
}

function draw() {
  background(25); // Dark background behind the comic book

  let pageWidth = width / 2;
  let pageHeight = height;

  // 1. Draw Left Page
  if (comicPages[currentPage]) {
    image(comicPages[currentPage], 0, 0, pageWidth, pageHeight);
  }

  // 2. Draw Right Page (currentPage + 1)
  if (comicPages[currentPage + 1]) {
    image(comicPages[currentPage + 1], pageWidth, 0, pageWidth, pageHeight);
  } else {
    // If there's an odd number of pages, draw a blank right page for the end
    fill(40);
    noStroke();
    rect(pageWidth, 0, pageWidth, pageHeight);
  }

  // 3. Comic Book Center Spine Shadow (Gives it a book feel)
  drawSpine(pageWidth, pageHeight);

  // 4. Outer Border
  stroke(0);
  strokeWeight(6);
  noFill();
  rect(0, 0, width, height);
}

function drawSpine(midX, h) {
  // Draws a subtle gradient in the middle to look like a book fold
  noStroke();
  for (let i = 0; i < 20; i++) {
    let alpha = map(i, 0, 20, 80, 0);
    fill(0, alpha);
    rect(midX - i, 0, 1, h); // Left side shadow
    rect(midX + i, 0, 1, h); // Right side shadow
  }
}

// Click to flip forward 2 pages
function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    nextSpread();
  }
}

// Keyboard controls
function keyPressed() {
  if (keyCode === RIGHT_ARROW) {
    nextSpread();
  } else if (keyCode === LEFT_ARROW) {
    prevSpread();
  }
}

// Flips forward by 2 pages
function nextSpread() {
  if (currentPage + 2 < comicPages.length) {
    currentPage += 2;
  } else {
    currentPage = 0; // Loop back to the beginning cover spread
  }
}

// Flips backward by 2 pages
function prevSpread() {
  if (currentPage - 2 >= 0) {
    currentPage -= 2;
  }
}