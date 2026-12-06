
var canvas = document.getElementById("myCanvas");
var ctx = canvas.getContext("2d");

// Draw face
ctx.beginPath();
ctx.arc(200, 200, 150, 0, 2 * Math.PI);
ctx.fillStyle = "yellow";
ctx.fill();
ctx.strokeStyle = "black";
ctx.lineWidth = 4;
ctx.stroke();

// Draw left eye
ctx.beginPath();
ctx.arc(145, 160, 15, 0, 2 * Math.PI);
ctx.fillStyle = "black";
ctx.fill();

// Draw right eye
ctx.beginPath();
ctx.arc(255, 160, 15, 0, 2 * Math.PI);
ctx.fill();

// Draw smiling mouth
ctx.beginPath();
ctx.arc(200, 200, 90, 0, Math.PI);
ctx.strokeStyle = "black";
ctx.lineWidth = 5;
ctx.stroke();
