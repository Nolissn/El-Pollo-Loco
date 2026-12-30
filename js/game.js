let canvas;
let world;
let keyboard = new Keyboard();

function init() {
  canvas = document.getElementById("canvasId");
  world = new World(canvas, keyboard);
}

window.addEventListener("keydown", (event) => {
  if (event.key == "ArrowRight") {
    keyboard.RIGHT = true;
  }

  if (event.key == "ArrowLeft") {
    keyboard.LEFT = true;
  }

  if (event.key == "ArrowUp") {
    keyboard.UP = true;
  }

  if (event.key == "ArrowDown") {
    keyboard.DOWN = true;
  }

  if (event.key == " ") {
    keyboard.SPACE = true;
  }

  if (event.key == "d") {
    keyboard.D = true;
  }
});

window.addEventListener("keyup", (event) => {
  if (event.key == "ArrowRight") {
    keyboard.RIGHT = false;
  }

  if (event.key == "ArrowLeft") {
    keyboard.LEFT = false;
  }

  if (event.key == "ArrowUp") {
    keyboard.UP = false;
  }

  if (event.key == "ArrowDown") {
    keyboard.DOWN = false;
  }

  if (event.key == " ") {
    keyboard.SPACE = false;
  }

  if (event.key == "d") {
    keyboard.D = false;
  }
});

function homeButtonPressed() {
  document.getElementById("homeButtonId").blur();
  document.getElementById("quitDialogId").showModal();
}

function goToMainMenu() {
  window.location.href = "index.html";
}

function closeDialog() {
  document.getElementById("quitDialogId").close();
}
