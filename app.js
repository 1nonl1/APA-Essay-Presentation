const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwX6YIGIPUeqMmDwzrKNEA6AoQkv4wFDT7FyQL0zDFHrSiFENo9d0n4awOAU8-O6Ulq/exec";
const POLL_ID = "my_yes_no_poll_v1"; 

const form = document.getElementById("pollForm");
const submitBtn = document.getElementById("submitBtn");
const statusText = document.getElementById("status");
const resultsDiv = document.getElementById("results");


function checkVoteStatus() {
  if (localStorage.getItem(POLL_ID) === "true") {
    submitBtn.disabled = true;
    submitBtn.textContent = "You Have Already Voted!";
    document.querySelectorAll('input[name="vote"]').forEach(input => input.disabled = true);
    statusText.textContent = "You have already submitted a vote on this device.";
  }
}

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
  
  if (localStorage.getItem(POLL_ID) === "true") return;

  const selected = document.querySelector('input[name="vote"]:checked').value;
  submitBtn.disabled = true;
  statusText.textContent = "Submitting...";

  try {
    localStorage.setItem(POLL_ID, "true");
    document.querySelectorAll('input[name="vote"]').forEach(input => input.disabled = true);

    await fetch(SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ answer: selected })
    });

    statusText.textContent = "Vote recorded!";
    resultsDiv.style.display = "block";
    
    await loadStats();
  } catch (error) {
    statusText.textContent = "Could not confirm your vote. This browser is locked to prevent a duplicate.";
    console.error(error);
  }
});

checkVoteStatus();
loadStats();
