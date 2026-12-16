const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwX6YIGIPUeqMmDwzrKNEA6AoQkv4wFDT7FyQL0zDFHrSiFENo9d0n4awOAU8-O6Ulq/exec";

const form = document.getElementById("pollForm");
const statusText = document.getElementById("status");

async function loadStats() {
  try {
    const response = await fetch(SCRIPT_URL);
    const stats = await response.json();

    document.getElementById("totalCount").textContent = stats.total;
    document.getElementById("yesStats").textContent = `${stats.yesCount} (${stats.yesPercent}%)`;
    document.getElementById("noStats").textContent = `${stats.noCount} (${stats.noPercent}%)`;
  } catch (error) {
    console.error("Error fetching stats:", error);
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const selected = document.querySelector('input[name="vote"]:checked').value;
  
  document.getElementById("submitBtn").disabled = true;
  statusText.textContent = "Submitting...";

  try {
    await fetch(SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ answer: selected })
    });

    statusText.textContent = "Vote recorded!";
    form.reset();
    await loadStats();
  } catch (error) {
    statusText.textContent = "Error submitting vote.";
    console.error(error);
  } finally {
    document.getElementById("submitBtn").disabled = false;
  }
});

loadStats();
