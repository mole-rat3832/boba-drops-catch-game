var c = document.getElementById("c");
var ctx = c.getContext("2d");
var score = 0;
var basketX = 160;
var drops = [];
var left = false;
var right = false;

document.addEventListener("keydown", function (e) {
  if (e.key == "ArrowLeft") left = true;
  if (e.key == "ArrowRight") right = true;
});
document.addEventListener("keyup", function (e) {
  if (e.key == "ArrowLeft") left = false;
  if (e.key == "ArrowRight") right = false;
});

function game() {
  ctx.clearRect(0, 0, 400, 500);

  if (left && basketX > 0) basketX -= 5;
  if (right && basketX < 320) basketX += 5;

  if (Math.random() < 0.02) {
    drops.push({ x: Math.random() * 380 + 10, y: 0 });
  }

  for (var i = 0; i < drops.length; i++) {
    drops[i].y += 3;
    ctx.fillStyle = "black";
    ctx.beginPath();
    ctx.arc(drops[i].x, drops[i].y, 8, 0, Math.PI * 2);
    ctx.fill();

    if (
      drops[i].y > 460 &&
      drops[i].y < 480 &&
      drops[i].x > basketX &&
      drops[i].x < basketX + 80
    ) {
      score++;
      document.getElementById("score").innerHTML = score;
      drops.splice(i, 1);
      i--;
    } else if (drops[i].y > 500) {
      drops.splice(i, 1);
      i--;
    }
  }

  ctx.fillStyle = "#8B4513";
  ctx.fillRect(basketX, 470, 80, 20);

  requestAnimationFrame(game);
}

game();

function fitPage() {
  document.body.style.zoom = 1;
  var zoom = window.innerHeight / document.documentElement.scrollHeight;
  if (zoom < 1) {
    document.body.style.zoom = Math.max(zoom, 0.5);
  }
}

window.addEventListener("resize", fitPage);
fitPage();
