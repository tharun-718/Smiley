# Ex07 Smiley Drawing using HTML5 Canvas
## Date:6/12/2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
```
index.html


<!DOCTYPE html>
<html>
<head>
    <title>Smiley Drawing</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <h2>Smiley Face Using HTML5 Canvas</h2>

    <canvas id="myCanvas" width="400" height="400">
    </canvas>

    <script src="script.js"></script>

</body>
</html>


style.css


body {
    text-align: center;
    font-family: Arial, sans-serif;
    background-color: lightblue;
}

h2 {
    color: darkblue;
}

canvas {
    background-color: white;
    border: 2px solid black;
    margin-top: 20px;
}


script.js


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

```

## OUTPUT
![alt text](<Screenshot 2026-12-06 114949.png>)


## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
