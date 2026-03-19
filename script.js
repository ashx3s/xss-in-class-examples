"use strict";

const basicOutputUnsafe = document.getElementById("basic-output-unsafe");

const updateOutputUnsafe = (message) => (basicOutputUnsafe.innerHTML = message);

const basicInputUnsafe = document.getElementById("basic-input-unsafe");

basicInputUnsafe.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    updateOutputUnsafe(basicInputUnsafe.value);
  }
});
const basicButtonUnsafe = document.getElementById("basic-button-unsafe");

basicButtonUnsafe.addEventListener("click", (e) => {
  updateOutputUnsafe(basicInputUnsafe.value);
});

const basicOutputSafe = document.getElementById("basic-output-safe");
const updateOutputSafe = (message) => (basicOutputSafe.textContent = message);

const basicInputSafe = document.getElementById("basic-input-safe");

basicInputSafe.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    updateOutputSafe(basicInputSafe.value);
  }
});

const basicButtonSafe = document.getElementById("basic-button-safe");

basicButtonSafe.addEventListener("click", (e) => {
  updateOutputSafe(basicInputSafe.value);
});

// sanitize an href tag
const safeRef = document.getElementById("sanitized-href");
const sanitizeHref = (href) => {
  if (href.toLowerCase().startsWith("javascript:")) {
    return "#";
  }
  console.log(href);
  return href;
};

safeRef.addEventListener("click", (e) => {
  if (safeRef.href.toLowerCase().startsWith("javascript:")) {
    e.preventDefault();
    return "#";
  }
  return safeRef.href;
});
