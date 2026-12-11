function setup() {
	createCanvas(windowWidth, windowHeight);
	background(100);
	noLoop()
}

function draw() {
//	circle(mouseX, mouseY, 20);

fill(255,0,0);
circle(200, 200, 200,);
	// creates the circle and fills it with red

fill(0,255,0);
ellipse(165, 175, 20, 25);
ellipse(235, 175, 20, 25);
	// creates the eyes and fills them with green
	
line(160, 235, 240, 235);
// creates the line mouth
	
	fill(128,0,128);
circle(500, 200, 159,);
	// creates the circle and fills it with purple

fill(128, 155, 0);
ellipse(475, 175, 25, 50);
ellipse(525, 175, 25, 50);
	// creates the eyes and fills them with chartreuse
	
line(460, 235, 540, 235);
// creates the line mouth

	

}


