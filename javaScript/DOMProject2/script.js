const btn = document.querySelector("#change-color-btn");
const box = document.querySelector("#color-box");

console.log(box);

btn.addEventListener("click", function () {
  box.style.backgroundColor = getRandomColor().toString();
});

function getRandomColor() {
  return (
    "#" +
    Math.floor((Math.random() * 0xffffff) << 0)
      .toString(16)
      .padStart(6, "0")
  );
}
