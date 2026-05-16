const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const scoreText = document.getElementById("score");
const ballsText = document.getElementById("balls");
const message = document.getElementById("message");
const hitBtn = document.getElementById("hitBtn");
const finalScore = document.getElementById("finalScore");
const popup = document.getElementById("gameOverPopup");
const highScoreText = document.getElementById("highScore");

let score = 0;
let balls = 12;
let gameOver = false;

let highScore = localStorage.getItem("highScore") || 0;
highScoreText.innerText = highScore;

const bat = {
  x: canvas.width/2-40,
  y: canvas.height-260,
  angle:0
};

const ball = {
  x: canvas.width/2,
  y:50,
  radius:15,
  speed:8,
  movingUp:false,
  velocityX:0,
  velocityY:0
};

function drawBackground(){

  const sky = ctx.createLinearGradient(0,0,0,canvas.height);

  sky.addColorStop(0,"#0f2027");
  sky.addColorStop(0.5,"#203a43");
  sky.addColorStop(1,"#2c5364");

  ctx.fillStyle = sky;
  ctx.fillRect(0,0,canvas.width,canvas.height);

  ctx.fillStyle = "#111";
  ctx.fillRect(0,0,canvas.width,130);

  for(let i=0;i<canvas.width;i+=40){

    ctx.fillStyle = i%80===0 ? "red" : "white";

    ctx.beginPath();
    ctx.arc(i,60,8,0,Math.PI*2);
    ctx.fill();

  }

  ctx.fillStyle = "#2ecc71";
  ctx.fillRect(0,canvas.height-250,canvas.width,250);

  ctx.fillStyle = "#d2b48c";
  ctx.fillRect(canvas.width/2-70,0,140,canvas.height);

}

function drawBatsman(){

  ctx.strokeStyle = "white";
  ctx.lineWidth = 6;

  ctx.beginPath();
  ctx.moveTo(bat.x, bat.y + 80);
  ctx.lineTo(bat.x - 15, bat.y + 130);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(bat.x + 20, bat.y + 80);
  ctx.lineTo(bat.x + 35, bat.y + 130);
  ctx.stroke();

  ctx.fillStyle = "#1e90ff";
  ctx.fillRect(bat.x - 15, bat.y + 10, 50, 70);

  ctx.beginPath();
  ctx.arc(bat.x + 10, bat.y - 15, 20, 0, Math.PI * 2);
  ctx.fillStyle = "#f1c27d";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(bat.x + 10, bat.y - 20, 22, Math.PI, 0);
  ctx.fillStyle = "navy";
  ctx.fill();

  ctx.save();

  ctx.translate(bat.x + 25, bat.y + 40);
  ctx.rotate(bat.angle);

  ctx.fillStyle = "#c68642";
  ctx.fillRect(0, -60, 18, 90);

  ctx.restore();

}

function drawBall(){

  ctx.beginPath();
  ctx.arc(ball.x,ball.y,ball.radius,0,Math.PI*2);
  ctx.fillStyle="red";
  ctx.fill();

}

function resetBall(){

  ball.x = canvas.width/2;
  ball.y = 50;
  ball.movingUp = false;
  ball.velocityX = 0;
  ball.velocityY = 0;

}

function showMessage(text){

  message.innerText = text;

  setTimeout(()=>{
    message.innerText = "";
  },1200);

}

function checkCollision(){

  if(
    ball.y + ball.radius > bat.y &&
    ball.y < bat.y + 140 &&
    ball.x > bat.x - 40 &&
    ball.x < bat.x + 70
  ){
    return true;
  }

  return false;

}

function hitShot(){

  if(gameOver) return;

  bat.angle = -0.8;

  setTimeout(()=>{
    bat.angle = 0;
  },150);

  if(checkCollision()){

    const runs = [1,2,4,6];
    const run = runs[Math.floor(Math.random()*runs.length)];

    score += run;

    scoreText.innerText = score;

    if(score > highScore){

      highScore = score;

      localStorage.setItem("highScore", highScore);

      highScoreText.innerText = highScore;

    }

    if(run===6){

      showMessage("🔥 SIX!");

    }else if(run===4){

      showMessage("⚡ FOUR!");

    }else{

      showMessage(run + " RUNS");

    }

    ball.movingUp = true;
    ball.velocityY = -16;
    ball.velocityX = (Math.random()-0.5)*12;

    setTimeout(()=>{
      resetBall();
      nextBall();
    },1200);

  }else{

    showMessage("❌ MISS");

    setTimeout(()=>{
      resetBall();
      nextBall();
    },800);

  }

}

function nextBall(){

  if(gameOver) return;

  balls--;

  if(balls<0){
    balls=0;
  }

  ballsText.innerText = balls;

  if(balls<=0){

    gameOver = true;

    finalScore.innerText = score;

    popup.classList.remove("hidden");

    return;

  }

  resetBall();

}

function restartGame(){
  location.reload();
}

function shareScore(){

  const text = `I scored ${score} runs in Ultimate Tap Cricket!`;

  navigator.clipboard.writeText(text);

  alert("Score copied! Share with friends.");

}

function setTheme(team){

  if(team==="csk"){
    document.body.style.background="gold";
  }

  if(team==="rcb"){
    document.body.style.background="darkred";
  }

  if(team==="mi"){
    document.body.style.background="#0066ff";
  }

}

hitBtn.addEventListener("click", hitShot);

window.addEventListener("touchstart", ()=>{
  hitShot();
});

function updateBall(){

  if(gameOver) return;

  if(ball.movingUp){

    ball.y += ball.velocityY;
    ball.x += ball.velocityX;

    ball.velocityY += 0.5;

    if(ball.y > canvas.height){

      resetBall();

    }

  }else{

    ball.y += ball.speed;

    if(ball.y > canvas.height){

      nextBall();

    }

  }

}

function gameLoop(){

  ctx.clearRect(0,0,canvas.width,canvas.height);

  drawBackground();
  drawBatsman();
  drawBall();

  updateBall();

  requestAnimationFrame(gameLoop);

}

gameLoop();

window.addEventListener("resize", ()=>{

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

});