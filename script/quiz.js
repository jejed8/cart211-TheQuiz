// credits: my dad helped me with the some code bits that handles data


"use strict";

// GLOBAL VARIABLES

let profileData = {};

let savedAnswers = JSON.parse(
  sessionStorage.getItem("quizAnswers") || "{}"
);

const quizForm = document.querySelector("#quiz-form");


// INITIALIZATION

async function init() {
  await loadProfileData();

  if (quizForm) {
    restoreAnswer();

    quizForm.addEventListener("submit", saveAnswer);
  }
}

init();


// LOAD JSON DATA

async function loadProfileData() {
  const response = await fetch("data/profile-data.json");
  profileData = await response.json();

  console.log("Profile data:", profileData);
}


// SAVE SELECTED ANSWER

function saveAnswer(event) {
  event.preventDefault();

  // Retrieve the selected radio input
  const selectedAnswer = quizForm.querySelector(
    'input[type="radio"]:checked'
  );

  if (!selectedAnswer) {
    return;
  }

  // Retrieve the question and answer identifiers
  const question = selectedAnswer.name;
  const answer = selectedAnswer.value;

  // Save the answer in the object
  savedAnswers[question] = answer;

  // Update session storage
  sessionStorage.setItem(
    "quizAnswers",
    JSON.stringify(savedAnswers)
  );

  // Display the collected data in the console
  console.log("Saved answers:", savedAnswers);
  console.log("Associated data:", getAnswerData(question));

  // Navigate to the next page
  window.location.href = quizForm.action;
}


// RESTORE PREVIOUS ANSWER

function restoreAnswer() {
  const inputs = quizForm.querySelectorAll(
    'input[type="radio"]'
  );

  inputs.forEach(input => {
    if (savedAnswers[input.name] === input.value) {
      input.checked = true;
    }
  });
}


// RETRIEVE ASSOCIATED DATA

function getAnswerData(question) {
  const answer = savedAnswers[question];

  if (!answer) {
    return null;
  }

  return profileData[question].choices[answer];
}
