const correctPasscode = "1903";

const unlockBtn = document.getElementById("unlockBtn");
const passcode = document.getElementById("passcode");
const message = document.getElementById("message");

unlockBtn.addEventListener("click", () => {

  if (passcode.value === correctPasscode) {

    message.style.color = "#FFD700";
    message.textContent = "✨ Access Granted...";

    setTimeout(() => {
      document.getElementById("passcode-screen").style.display = "none";

document.getElementById("access-screen").style.display = "flex";

setTimeout(() => {

  document.getElementById("access-screen").style.display = "none";

  document.getElementById("bouquet-screen").style.display = "flex";

}, 5000);
    }, 1200);

  } else {

    message.style.color = "#ffb3b3";
    message.textContent = "Think back to our first call. 🤍";

    passcode.animate([
      { transform: "translateX(-8px)" },
      { transform: "translateX(8px)" },
      { transform: "translateX(-8px)" },
      { transform: "translateX(8px)" },
      { transform: "translateX(0)" }
    ], {
      duration: 400
    });

  }

});
const cameraBtn = document.getElementById("cameraBtn");

cameraBtn.addEventListener("click", () => {

  document.getElementById("bouquet-screen").style.display = "none";

  document.getElementById("camera-screen").style.display = "flex";

});
const cameraScreen = document.getElementById("camera-screen");

cameraScreen.addEventListener("click", () => {

  // Flash effect
  document.getElementById("flash").classList.add("flash-active");

  setTimeout(() => {

    document.getElementById("camera-screen").style.display = "none";

    document.getElementById("moiz-photo-screen").style.display = "flex";

  }, 1000);

});
const takePhotoBtn = document.getElementById("takePhotoBtn");

takePhotoBtn.addEventListener("click", () => {

  // Hide camera screen
  document.getElementById("camera-screen").style.display = "none";

  // Show flash screen
  document.getElementById("flash-screen").style.display = "flex";

  // After flash, show photo
  setTimeout(() => {

    document.getElementById("flash-screen").style.display = "none";

    document.getElementById("photo-screen").style.display = "flex";

  }, 1000);

});
const letterBtn = document.getElementById("letterBtn");

letterBtn.addEventListener("click", () => {

  document.getElementById("photo-screen").style.display = "none";

  document.getElementById("letter-screen").style.display = "flex";

  setTimeout(() => {
    document.getElementById("finalWish").style.opacity = "1";
  }, 3000);

});
const endBtn = document.getElementById("endBtn");

endBtn.addEventListener("click", () => {

  document.getElementById("letter-screen").style.display = "none";

  document.getElementById("final-screen").style.display = "flex";

  setTimeout(() => {
    document.getElementById("kajuSignature").style.opacity = "1";
  }, 2000);

});