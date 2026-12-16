/*let grading = function (score) {
  if (score > 70) {
    return "A";
  } else if (score >= 60 && score <= 70) {
    return "B";
  } else if (score >= 50 && score <= 60) {
    return "C";
  } else return "D";
};

console.log(grading(100));

let quadractic = function (a, b, c) {
  const k = b ** 2 - 4 * a * c;
  const x1 = ((-b + Math.sqrt(k)) / 2) * a;
  const x2 = ((-b - Math.sqrt(k)) / 2) * a;

  return [x1, x2];
};
console.log(quadractic(1, 5, 6));
*/

const btn = document.querySelector("button");
const nav = document.querySelector("nav");

function showNav() {
  nav.style.display = "block";
}

function hideNav() {
  nav.style.display = "none";
}

function hideNavEsc(e) {
  if (e.key === "Escape") {
    nav.style.display = "none";
  }
}

function handleEventListeners() {
  if (matchMedia("(width > 800px)").matches) {
    btn.removeEventListener("click", showNav);
    nav.removeEventListener("click", hideNav);
    document.body.removeEventListener("keydown", hideNavEsc);
    if (nav.style.display === "none") {
      nav.style.display = "block";
    }
  } else {
    btn.addEventListener("click", showNav);
    nav.addEventListener("click", hideNav);
    document.body.addEventListener("keydown", hideNavEsc);
    if (nav.style.display === "block") {
      nav.style.display = "none";
    }
  }
}

handleEventListeners();

window.addEventListener("resize", handleEventListeners);
