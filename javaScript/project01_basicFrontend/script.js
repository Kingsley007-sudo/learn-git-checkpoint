const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const data = new FormData(form);
  const answers = Object.fromEntries(data.entries());

  let correct = 0;
  for (const [key, value] of Object.entries(answers)) {
    if (key === "question_1" && value === "option_1") {
      correct++;
    } else if (key === "question_2" && value === "option_2") {
      correct++;
    } else if (key === "question_3" && value === "option_3") {
      correct++;
    }
  }

  const totalQuestions = Object.keys(answers).length;
  alert(`You scored ${correct} out of ${totalQuestions}`);
});
