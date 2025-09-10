const canvas = document.getElementById("emojiCanvas");
const ctx = canvas.getContext("2d");

const shapeSelect = document.getElementById("shapeSelect");
const faceColorInput = document.getElementById("faceColor");
const eyesSelect = document.getElementById("eyesSelect");
const mouthSelect = document.getElementById("mouthSelect");
const accessorySelect = document.getElementById("accessorySelect");
const downloadBtn = document.getElementById("downloadBtn");

function drawEmoji() {
  const shape = shapeSelect.value;
  const faceColor = faceColorInput.value;
  const eyes = eyesSelect.value;
  const mouth = mouthSelect.value;
  const accessory = accessorySelect.value;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Face Shape
  ctx.fillStyle = faceColor;
  ctx.beginPath();
  if (shape === "circle") {
    ctx.arc(125, 125, 100, 0, Math.PI * 2);
  } else if (shape === "square") {
    ctx.rect(40, 40, 170, 170);
  } else if (shape === "oval") {
    ctx.ellipse(125, 125, 100, 70, 0, 0, Math.PI * 2);
  } else if (shape === "star") {
    for (let i = 0; i < 5; i++) {
      ctx.lineTo(
        125 + 100 * Math.cos((18 + i * 72) * Math.PI / 180),
        125 - 100 * Math.sin((18 + i * 72) * Math.PI / 180)
      );
      ctx.lineTo(
        125 + 50 * Math.cos((54 + i * 72) * Math.PI / 180),
        125 - 50 * Math.sin((54 + i * 72) * Math.PI / 180)
      );
    }
  }
  ctx.closePath();
  ctx.fill();

  // Eyes
  ctx.fillStyle = "black";
  ctx.strokeStyle = "black";
  if (eyes === "normal") {
    ctx.beginPath();
    ctx.arc(85, 100, 10, 0, Math.PI * 2);
    ctx.arc(165, 100, 10, 0, Math.PI * 2);
    ctx.fill();
  } else if (eyes === "happy") {
    ctx.beginPath();
    ctx.arc(85, 105, 10, 0, Math.PI);
    ctx.arc(165, 105, 10, 0, Math.PI);
    ctx.stroke();
  } else if (eyes === "wink") {
    ctx.beginPath();
    ctx.arc(85, 100, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(155, 100);
    ctx.lineTo(175, 100);
    ctx.stroke();
  } else if (eyes === "angry") {
    ctx.beginPath();
    ctx.moveTo(75, 90); ctx.lineTo(95, 100);
    ctx.moveTo(155, 100); ctx.lineTo(175, 90);
    ctx.stroke();
  } else if (eyes === "hearts") {
    ctx.fillStyle = "red";
    ctx.font = "20px Arial";
    ctx.fillText("❤", 80, 105);
    ctx.fillText("❤", 160, 105);
  } else if (eyes === "sunglasses") {
    ctx.fillStyle = "black";
    ctx.fillRect(70, 90, 40, 20);
    ctx.fillRect(140, 90, 40, 20);
    ctx.fillRect(110, 97, 30, 5);
  }

  // Mouth
  ctx.strokeStyle = "black";
  ctx.fillStyle = "black";
  if (mouth === "smile") {
    ctx.beginPath();
    ctx.arc(125, 150, 50, 0, Math.PI);
    ctx.stroke();
  } else if (mouth === "open") {
    ctx.beginPath();
    ctx.arc(125, 160, 20, 0, Math.PI * 2);
    ctx.stroke();
  } else if (mouth === "sad") {
    ctx.beginPath();
    ctx.arc(125, 190, 40, Math.PI, 2 * Math.PI);
    ctx.stroke();
  } else if (mouth === "surprised") {
    ctx.beginPath();
    ctx.arc(125, 160, 15, 0, Math.PI * 2);
    ctx.stroke();
  } else if (mouth === "tongue") {
    ctx.beginPath();
    ctx.arc(125, 160, 20, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(125, 170, 10, 0, Math.PI * 2);
    ctx.fill();
  } else if (mouth === "flat") {
    ctx.beginPath();
    ctx.moveTo(100, 160);
    ctx.lineTo(150, 160);
    ctx.stroke();
  }

  // Accessories
  ctx.fillStyle = "black";
  if (accessory === "hat") {
    ctx.fillRect(70, 40, 110, 20); // hat top
    ctx.fillRect(50, 60, 150, 15); // brim
  } else if (accessory === "glasses") {
    ctx.strokeRect(65, 90, 40, 30);
    ctx.strokeRect(145, 90, 40, 30);
    ctx.beginPath();
    ctx.moveTo(105, 105);
    ctx.lineTo(145, 105);
    ctx.stroke();
  } else if (accessory === "mustache") {
    ctx.beginPath();
    ctx.moveTo(100, 170);
    ctx.bezierCurveTo(90, 160, 110, 160, 100, 170);
    ctx.moveTo(150, 170);
    ctx.bezierCurveTo(140, 160, 160, 160, 150, 170);
    ctx.stroke();
  }
}

// Event listeners
shapeSelect.addEventListener("change", drawEmoji);
faceColorInput.addEventListener("input", drawEmoji);
eyesSelect.addEventListener("change", drawEmoji);
mouthSelect.addEventListener("change", drawEmoji);
accessorySelect.addEventListener("change", drawEmoji);
downloadBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "custom_emoji.png";
  link.href = canvas.toDataURL();
  link.click();
});

// Initial draw
drawEmoji();
