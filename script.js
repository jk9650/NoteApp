const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const pen = document.getElementById("pen");
const eraser = document.getElementById("eraser");
const colorPicker = document.getElementById("color");
const size = document.getElementById("size");
const clear = document.getElementById("clear");

let drawing = false;
let tool = "pen";

canvas.width = 900;
canvas.height = 450;

pen.onclick = () => tool = "pen";
eraser.onclick = () => tool = "eraser";

clear.onclick = () => {
ctx.clearRect(0,0,canvas.width,canvas.height);
};

canvas.addEventListener("mousedown",startDraw);
canvas.addEventListener("mouseup",stopDraw);
canvas.addEventListener("mousemove",draw);

function startDraw(e){
drawing = true;
draw(e);
}

function stopDraw(){
drawing = false;
ctx.beginPath();
}

function draw(e){

if(!drawing) return;

ctx.lineWidth = size.value;
ctx.lineCap = "round";

if(tool === "pen"){
ctx.strokeStyle = colorPicker.value;
}else{
ctx.strokeStyle = "white";
}

ctx.lineTo(e.offsetX,e.offsetY);
ctx.stroke();

ctx.beginPath();
ctx.moveTo(e.offsetX,e.offsetY);

}