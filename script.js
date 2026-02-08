const progressBar = document.querySelector(".progress-container");
progressBar.style.display = "none";

let currentLayer = 0;

function nextLayer() {
  const layers = document.querySelectorAll(".layer");

  layers[currentLayer].classList.remove("active");
  currentLayer++;

  // SHOW progress bar after intro page
  if (currentLayer === 1) {
    progressBar.style.display = "block";
  }

  if (currentLayer === 6) levelUp(33);
  if (currentLayer === 11) levelUp(66);
  if (currentLayer === 16) levelUp(100);

  if (layers[currentLayer]) {
    layers[currentLayer].classList.add("active");
  }
}


function levelUp(percent) {
  document.getElementById("progressBar").style.width = percent + "%";
}

function checkInput(input) {
  const button = input.parentElement.querySelector("button");
  button.disabled = input.value.trim() === "";
}
