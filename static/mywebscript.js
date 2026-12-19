async function runAnalysis() {
  const text = document.getElementById("textToAnalyze").value;
  const output = document.getElementById("system_response");
  try {
    const reply = await fetch("emotionDetector?textToAnalyze=" + encodeURIComponent(text));
    if (!reply.ok) throw new Error();
    output.textContent = await reply.text();
  } catch (error) {
    output.textContent = "The analysis service could not be reached. Try again.";
  }
}
