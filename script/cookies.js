"use strict";

const cookiePopup = document.querySelector("#cookie-popup");
const acceptCookies = document.querySelector("#accept-cookies");
const declineCookies = document.querySelector("#decline-cookies");

// Only show the notice if the visitor has not made a choice this session.
/*if (!sessionStorage.getItem("cookiePreference")) {
  cookiePopup.hidden = false;
}*/

// Show cookies every refresh
cookiePopup.hidden = false;

acceptCookies.addEventListener("click", () => savePreference("accepted"));
declineCookies.addEventListener("click", () => savePreference("declined"));

function savePreference(preference) {
  sessionStorage.setItem("cookiePreference", preference);
  cookiePopup.hidden = true;
}
