const registerBtn = document.getElementById("registerBtn");
const icons = document.getElementById("icons");
const registerOverlay = document.getElementById("registerOverlay");
const registerBox = document.getElementById("registerBox");
const successBox = document.getElementById("successBox");

// On page load
if (localStorage.getItem("registered") === "true") {
  registerBtn.style.display = "none";
  icons.style.display = "flex";
}

// Open modal
registerBtn.onclick = () => {
  registerOverlay.style.display = "flex";
};

// Close modal
function closeRegister() {
  registerOverlay.style.display = "none";
}

// Login success
function loginSuccess() {
  localStorage.setItem("registered", "true");

  registerBox.style.display = "none";
  successBox.style.display = "flex";

  setTimeout(() => {
    registerOverlay.style.display = "none";
    registerBtn.style.display = "none";
    icons.style.display = "flex";
  }, 2000);
}



  // document.querySelector('.explore-btn').onclick = () => {
  //   window.location.href = "explore.html";

