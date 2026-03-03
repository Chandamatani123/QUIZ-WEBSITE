const score = parseInt(localStorage.getItem("lastScore")) || 0;
const total = parseInt(localStorage.getItem("totalQuestions")) || 10;
const level = parseInt(localStorage.getItem("selectedLevel")) || 1;

  

  document.getElementById("scoreText").innerText =
    "Score: " + score + " / " + total;

  
  let stars = "";
  if (score >= 8) {
    stars = "⭐⭐⭐ Excellent!";
  } else if (score >= 5) {
    stars = "⭐⭐ Good Job!";
  } else {
    stars = "⭐ Keep Practicing!";
  }

  document.getElementById("stars").innerText = stars;

  function nextLevel() {
    localStorage.setItem("selectedLevel", level + 1);
    window.location.href = "quiz.html";
  }

  function goLevels() {
    window.location.href = "level.html";
  }
