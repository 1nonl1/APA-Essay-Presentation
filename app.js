const SCRIPT_URL = "PASTE_YOUR_WEB_APP_URL_HERE";

const form = document.getElementById("surveyForm");
const statusText = document.getElementById("status");

// Fetch and print statistics when the page loads
async function loadStats() {
  try {
    const response = await fetch(SCRIPT_URL);
    const stats = await response.json();

    document.getElementById("totalCount").textContent = stats.totalResponses;
    document.getElementById("avgRating").textContent = `${stats.averageRating} / 5`;
  } catch (error) {
    console.error("Error fetching stats:", error);
  }
}

// Handle form submission
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  document.getElementById("submitBtn").disabled = true;
  statusText.textContent = "Submitting...";

  const payload = {
    name: document.getElementById("name").value,
    rating: document.getElementById("rating").value
  };

  try {
    // Note: Sending as text/plain avoids CORS preflight issues with Google Apps Script
    await fetch(SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });

    statusText.textContent = "Thank you! Response recorded.";
    form.reset();
    await loadStats(); // Refresh statistics immediately
  } catch (error) {
    statusText.textContent = "Error submitting form.";
    console.error(error);
  } finally {
    document.getElementById("submitBtn").disabled = false;
  }
});

// Initial load
loadStats();
