const muteButton = document.getElementById("MuteButtonId");

function initMenu() {
  checkMuteButtonState();
}

function checkMuteButtonState() {
  if (localStorage.getItem("isMuted") !== null) {
    safeStateInLocalStorage();
  } else {
    localStorage.setItem("isMuted", false);
  }
  updateMuteButtonIconBasedOnLocalStorage();
}

function toggleMuteButton() {
  muteButton.classList.toggle("muted");
  safeStateInLocalStorage();
}

function safeStateInLocalStorage() {
  const isMuted = muteButton.classList.contains("muted");
  localStorage.setItem("isMuted", isMuted);
}

function updateMuteButtonIconBasedOnLocalStorage() {
  const isMuted = localStorage.getItem("isMuted") === "true";
  muteButton.classList.toggle("muted", isMuted);
}
