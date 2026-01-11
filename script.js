setInterval(() => {
  let heart = document.createElement("div");
  heart.innerHTML = "💖";
  heart.style.position = "absolute";
  
  // random horizontal position
  heart.style.left = Math.random() * 100 + "vw";

  // random size
  const size = Math.random() * 20 + 20; // 20px - 40px
  heart.style.fontSize = size + "px";

  // random rotation
  const rotate = Math.random() * 360;
  heart.style.transform = `rotate(${rotate}deg)`;

  heart.style.top = "-50px";
  heart.style.opacity = 1;
  document.body.appendChild(heart);

  let fall = 0;
  const speed = Math.random() * 2 + 1; // different falling speed

  const drop = setInterval(() => {
    fall += speed;
    heart.style.top = fall + "px";

    // fade out near bottom
    if (fall > window.innerHeight - 100) {
      heart.style.opacity -= 0.02;
    }

    if (fall > window.innerHeight || heart.style.opacity <= 0) {
      heart.remove();
      clearInterval(drop);
    }
  }, 20);
}, 300);
