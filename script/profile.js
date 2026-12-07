"use strict";

let profileData = {};
let savedAnswers = JSON.parse(sessionStorage.getItem("quizAnswers") || "{}");

const analysis = document.querySelector("#analysis");
const responseCount = document.querySelector("#response-count");
const status = document.querySelector("#status");
const completion = document.querySelector("#completion");

async function init() {
  try {
    const response = await fetch("data/profile-data.json");
    if (!response.ok) throw new Error("Could not load profile data");
    profileData = await response.json();
    displayProfile();
  } catch (error) {
    status.textContent = "[ ERROR: PROFILE DATA UNAVAILABLE ]";
    console.error(error);
  }
}

function displayProfile() {
  let count = 0;

  // Retrieve the information associated with each saved answer.
  for (let question in profileData) {
    let answer = savedAnswers[question];
    let data = profileData[question].choices[answer];

    if (!data) continue;
    count++;

    let record = document.createElement("section");
    record.className = "record";
    let heading = document.createElement("h2");
    heading.textContent = `${question.toUpperCase()} / ${profileData[question].category}`;
    record.appendChild(heading);

    let details = document.createElement("dl");
    let fields = {
      "INPUT": data.answer,
      "INFERENCE": data.inference,
      "PREDICTION": data.prediction,
      "SEGMENT": data.segment,
      "AD TARGET": data.advertising
    };

    // Display each field as a terminal-style label and value.
    for (let label in fields) {
      let term = document.createElement("dt");
      let value = document.createElement("dd");
      term.textContent = label + ":";
      value.textContent = fields[label];
      details.append(term, value);
    }

    record.appendChild(details);
    analysis.appendChild(record);
  }

  responseCount.textContent = `> ${count} quiz responses retrieved.`;

  if (count === 0) {
    status.textContent = "[ NO SESSION DATA ]";
    return;
  }

  status.textContent = "[ DATA ACQUISITION COMPLETE ]";
  completion.textContent = "> Consumer model generated. Session terminated.";
}

init();
