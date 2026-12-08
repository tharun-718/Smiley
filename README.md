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

<!DOCTYPE html>
<html>
<head>
    <title>Drawing Application</title>

    <style>
        body {
            font-family: Arial;
            text-align: center;
            background-color: #eaf2f8;
        }

        h1 {
            color: darkblue;
        }

        .toolbar {
            background-color: white;
            padding: 15px;
            margin: 20px auto;
            width: 80%;
            border-radius: 10px;
        }

        button, select, input {
            padding: 8px;
            margin: 5px;
            cursor: pointer;
        }

        button {
            background-color: #2874a6;
            color: white;
            border: none;
            border-radius: 5px;
        }

        button:hover {
            background-color: #154360;
        }

        canvas {
            background-color: white;
            border: 2px solid black;
            cursor: crosshair;
        }
    </style>
</head>

<body>

    <h1>Drawing Application</h1>

    <div class="toolbar">

        <label>Shape:</label>

        <select id="shape">
            <option value="line">Line</option>
            <option value="circle">Circle</option>
            <option value="rectangle">Rectangle</option>
        </select>

        <label>Color:</label>
        <input type="color" id="color" value="#000000">

        <label>Line Width:</label>

        <select id="width">
            <option value="2">2</option>
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="15">15</option>
        </select>

        <button onclick="erase()">Erase</button>

        <button onclick="clearCanvas()">Clear Canvas</button>

    </div>

    <canvas id="canvas" width="800" height="400"></canvas>

    <script>

        var canvas = document.getElementById("canvas");
        var ctx = canvas.getContext("2d");

        var drawing = false;
        var startX, startY;
        var oldImage;

        canvas.addEventListener("mousedown", function(e) {

            drawing = true;

            startX = e.offsetX;
            startY = e.offsetY;

            oldImage = ctx.getImageData(
                0, 0, canvas.width, canvas.height
            );

        });

        canvas.addEventListener("mousemove", function(e) {

            if (!drawing) return;

            ctx.putImageData(oldImage, 0, 0);

            var x = e.offsetX;
            var y = e.offsetY;

            ctx.beginPath();

            ctx.strokeStyle = document.getElementById("color").value;
            ctx.lineWidth = document.getElementById("width").value;

            var shape = document.getElementById("shape").value;

            if (shape == "line") {

                ctx.moveTo(startX, startY);
                ctx.lineTo(x, y);

            }

            else if (shape == "rectangle") {

                ctx.rect(
                    startX, startY,
                    x - startX, y - startY
                );

            }

            else if (shape == "circle") {

                var radius = Math.sqrt(
                    Math.pow(x - startX, 2) +
                    Math.pow(y - startY, 2)
                );

                ctx.arc(startX, startY, radius, 0, 2 * Math.PI);

            }

            ctx.stroke();

        });

        canvas.addEventListener("mouseup", function() {
            drawing = false;
        });

        canvas.addEventListener("mouseleave", function() {
            drawing = false;
        });

        function clearCanvas() {

            ctx.clearRect(
                0, 0, canvas.width, canvas.height
            );

        }

        function erase() {

            document.getElementById("color").value = "#ffffff";

            document.getElementById("width").value = "15";

            document.getElementById("shape").value = "line";

        }

    </script>

</body>
</html>

```

## OUTPUT
![alt text](<Screenshot 2026-12-08 185114.png>)

## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
