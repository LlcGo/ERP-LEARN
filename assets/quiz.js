/**
 * Minimal quiz helper for lessons.
 * Each .quiz needs data-answer="a|b|c|..." matching input values.
 */
(function () {
  function wire(quiz) {
    const answer = quiz.getAttribute("data-answer");
    const feedback = quiz.querySelector(".feedback");
    const button = quiz.querySelector("button[type='button']");
    if (!answer || !feedback || !button) return;

    button.addEventListener("click", function () {
      const picked = quiz.querySelector("input[type='radio']:checked");
      if (!picked) {
        feedback.className = "feedback bad";
        feedback.textContent = "先选一个选项，再核对。";
        return;
      }
      const ok = picked.value === answer;
      feedback.className = "feedback " + (ok ? "ok" : "bad");
      feedback.textContent = ok
        ? quiz.getAttribute("data-ok") || "对。"
        : quiz.getAttribute("data-bad") || "不对，再看一层级职责后重试。";
    });
  }

  document.querySelectorAll(".quiz").forEach(wire);
})();
