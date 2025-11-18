const btn = document.getElementById("toggleBtn");
const moreText = document.getElementById("moreText");

btn.addEventListener("click", function () {
  if (moreText.style.display === "none" || moreText.style.display === "") {
    moreText.style.display = "block";
    btn.textContent = "Show Less";
  } else {
    moreText.style.display = "none";
    btn.textContent = "Show More";
  }
});
