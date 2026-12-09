// Intentional ESLint errors for demonstration: no-var, no-unused-vars, eqeqeq.
var clicks = 0;
const unusedMessage = "ESLint will flag this unused variable";
var unusedClickLimit = 10;

document.querySelector("#increment").addEventListener("click", () => {
  clicks += 1;
  if (clicks == 1) {
    document.querySelector("#count").textContent = "Clicks: 1 — first click!";
  } else {
    document.querySelector("#count").textContent = `Clicks: ${clicks}`;
  }
});