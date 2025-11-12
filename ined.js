function loadQuestion(index) {
  // Get the current question object
  const q = quizData[index];

  // Start building the HTML for the question
  let html = `<h2 class="text-lg font-semibold">${q.question}</h2>`;

  // Add each option as a radio button
  q.options.forEach(opt => {
    const checked = userAnswers[index] === opt ? "checked" : "";
    html += `
      <label class="block">
        <input type="radio" name="option" value="${opt}" ${checked} class="mr-2">
        ${opt}
      </label>
    `;
  });
  

  // Insert the built HTML into the quiz container
  quizContainer.innerHTML = html;

  // Disable "Previous" button if this is the first question
  prevBtn.disabled = index === 0;

  // Hide "Next" button if this is the last question
  if (index === quizData.length - 1) {
    nextBtn.style.display = "none";
    submitBtn.classList.remove("hidden"); // Show submit
  } else {
    nextBtn.style.display = "inline-block";
    submitBtn.classList.add("hidden"); // Hide submit
  }
}