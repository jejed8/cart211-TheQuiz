
"use strict";

// HTML elements
const loadingMessage = document.querySelector("#loading-message");
const loadingFill = document.querySelector("#loading-fill");

// Loading messages
const messages = [
  "Discovering your magical creature...",
  "Analyzing your answers...",
  "Identifying behavioral patterns...",
  "Predicting consumer behavior...",
  "Generating your consumer profile..."
];

// Loading progress
let progress = 0;

// Update the loading screen every 100 milliseconds
const loadingInterval = setInterval(updateLoading, 100);

function updateLoading() {
  progress++;

  // Update the progress bar
  loadingFill.style.width = `${progress}%`;

  // Change the loading message every 20%
  let index = Math.floor(progress / 20);

  if (index < messages.length) {
    loadingMessage.textContent = messages[index];
  }

  // Redirect once loading is complete
  if (progress >= 100) {
    clearInterval(loadingInterval);

    window.location.href = "profile.html";
  }
}
