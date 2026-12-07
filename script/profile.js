"use strict";

// GLOBAL VARIABLES

let profileData = {};
let savedAnswers = JSON.parse(sessionStorage.getItem("quizAnswers") || "{}");

// HTML ELEMENTS

const collectedData = document.querySelector("#collected-data");
const inferredData = document.querySelector("#inferred-data");
const consumerSegments = document.querySelector("#consumer-segments");
const predictions = document.querySelector("#predictions");
const advertisingOpportunities = document.querySelector(
  "#advertising-opportunities",
);

const responseCount = document.querySelector("#response-count");

const segmentCount = document.querySelector("#segment-count");

// INITIALIZATION

async function init() {
  await loadProfileData();
  displayProfile();
}

init();

// LOAD JSON DATA

async function loadProfileData() {
  const response = await fetch("data/profile-data.json");
  profileData = await response.json();
}

// GENERATE CONSUMER PROFILE

function displayProfile() {
  let count = 0;

  // Loop through each question in the JSON file

  for (let question in profileData) {
    // Retrieve the selected answer

    let answer = savedAnswers[question];

    // Skip unanswered questions
    if (!answer) {
      continue;
    }

    // Retrieve the associated information

    let category = profileData[question].category;
    let data = profileData[question].choices[answer];

    // Skip invalid answers

    if (!data) {
      continue;
    }

    count++;

    // 01 - COLLECTED DATA

    collectedData.innerHTML += `
      <div class="data-entry">

        <span>Q0${count} — ${category}</span>

        <p>${data.answer}</p>

      </div>
    `;

    // 02 - INFERRED CHARACTERISTICS

    inferredData.innerHTML += `
      <div class="data-entry">

        <span>${category}</span>

        <p>${data.inference}</p>

      </div>
    `;

    // 03 - CONSUMER SEGMENTATION

    consumerSegments.innerHTML += `
      <span class="segment">

        ${data.segment}

      </span>
    `;

    // 04 - PREDICTIVE BEHAVIORAL ANALYSIS

    predictions.innerHTML += `
      <tr>

        <td>${category}</td>

        <td>${data.prediction}</td>

      </tr>
    `;

    // 05 - COMMERCIAL TARGETING OPPORTUNITIES

    advertisingOpportunities.innerHTML += `
      <div class="advertising-card">

        <span class="target-label">
          TARGET_0${count}
        </span>

        <h4>${data.advertising}</h4>

        <p>${data.segment}</p>

      </div>
    `;
  }

  // UPDATE STATISTICS

  responseCount.textContent = `0${count}`;
  segmentCount.textContent = `0${count}`;

  // HANDLE EMPTY SESSION

  if (count === 0) {
    collectedData.textContent = "No session data available.";
    inferredData.textContent = "Insufficient data.";
    consumerSegments.textContent = "No segments identified.";

    predictions.innerHTML = `
      <tr>
        <td colspan="2">Insufficient data.</td>
      </tr>
    `;

    advertisingOpportunities.textContent =
      "No targeting opportunities identified.";
  }
}
