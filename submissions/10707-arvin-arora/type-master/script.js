const words = [
  "river",
  "bright",
  "window",
  "quiet",
  "forest",
  "learn",
  "beyond",
  "silver",
  "garden",
  "motion",
  "cloud",
  "simple",
  "craft",
  "light",
  "open",
  "gentle",
  "bridge",
  "clear",
  "future",
  "steady",
];
const inputField = document.querySelector("#input-field");
const display = document.querySelector("#text");
const timeDisplay = document.querySelector("#time");
let allLetters = [],
  target = "",
  timer = null,
  started = null,
  finished = false;
const duration = 30;
function renderText() {
  const previous = target;
  do {
    target = Array.from(
      { length: 12 },
      () => words[Math.floor(Math.random() * words.length)],
    ).join(" ");
  } while (target === previous);
  display.replaceChildren();
  for (const character of target) {
    const span = document.createElement("span");
    span.className = "letter";
    span.textContent = character;
    display.append(span);
  }
  allLetters = display.querySelectorAll(".letter");
}
function updateLetterDetails(input) {
  allLetters.forEach((letter, index) => {
    letter.className = "letter";
    if (index < input.length) {
      letter.classList.add(
        input[index] === target[index] ? "correct" : "incorrect",
      );
    } else if (index === input.length) {
      letter.classList.add("current");
    }
  });
}
function endTest() {
  if (finished) return;
  finished = true;
  clearInterval(timer);
  const elapsed = Math.max((performance.now() - started) / 1000, 1);
  const value = inputField.value;
  let correct = 0;
  for (let i = 0; i < value.length; i++) if (value[i] === target[i]) correct++;
  document.querySelector("#wpm").textContent = Math.round(
    ((correct / 5) * 60) / elapsed,
  );
  document.querySelector("#accuracy").textContent =
    (value.length ? Math.round((correct / value.length) * 100) : 0) + "%";
  document.querySelector("#results").hidden = false;
  inputField.disabled = true;
}
function reset() {
  clearInterval(timer);
  timer = null;
  started = null;
  finished = false;
  inputField.value = "";
  inputField.disabled = false;
  timeDisplay.textContent = duration;
  document.querySelector("#results").hidden = true;
  renderText();
  updateLetterDetails("");
}
document.addEventListener("DOMContentLoaded", reset);
inputField.addEventListener("input", () => {
  if (finished) return;
  if (started === null && inputField.value.length) {
    started = performance.now();
    timer = setInterval(() => {
      const remaining = Math.max(
        0,
        duration - (performance.now() - started) / 1000,
      );
      timeDisplay.textContent = Math.ceil(remaining);
      if (remaining <= 0) endTest();
    }, 100);
  }
  if (inputField.value.length > target.length)
    inputField.value = inputField.value.slice(0, target.length);
  updateLetterDetails(inputField.value);
  if (started !== null && inputField.value.length === target.length) endTest();
});
inputField.addEventListener("focus", () => display.classList.add("focused"));
inputField.addEventListener("blur", () => display.classList.remove("focused"));
document.querySelector("#reset").addEventListener("click", () => {
  reset();
  inputField.focus();
});
