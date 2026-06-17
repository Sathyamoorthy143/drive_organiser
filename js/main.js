// main.js – Handles Google authentication, data fetching (stubbed), and chart rendering.

// Utility to create a Chart.js chart
function createChart(ctx, type, data, options) {
  return new Chart(ctx, {
    type: type,
    data: data,
    options: options,
  });
}

// Stub data for Gmail activity (sent, received, drafts, spam)
function getGmailStubData() {
  return {
    labels: ["Sent", "Received", "Drafts", "Spam"],
    datasets: [{
      label: "Emails",
      data: [120, 340, 45, 20],
      backgroundColor: [
        "var(--primary-trust)",
        "var(--primary-growth)",
        "var(--primary-creativity)",
        "var(--primary-alert)"
      ],
    }]
  };
}

// Stub data for Drive usage (used vs free)
function getDriveStubData() {
  return {
    labels: ["Used", "Free"],
    datasets: [{
      label: "Drive Space",
      data: [75, 25], // percentages
      backgroundColor: [
        "var(--primary-urgency)",
        "var(--primary-optimism)"
      ],
    }]
  };
}

// Render Gmail bar chart
function renderGmailChart() {
  const canvas = document.createElement("canvas");
  canvas.id = "gmailChart";
  const container = document.getElementById("email-section");
  container.innerHTML = "";
  container.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const data = getGmailStubData();
  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Gmail Activity" }
    }
  };
  createChart(ctx, "bar", data, options);
}

// Render Drive pie chart
function renderDriveChart() {
  const canvas = document.createElement("canvas");
  canvas.id = "driveChart";
  const container = document.getElementById("drive-section");
  container.innerHTML = "";
  container.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const data = getDriveStubData();
  const options = {
    responsive: true,
    plugins: {
      legend: { position: "right" },
      title: { display: true, text: "Drive Usage" }
    }
  };
  createChart(ctx, "pie", data, options);
}

// After successful sign-in, fetch data and render charts (using stub data for now)
function fetchGmailActivity() {
  // Real implementation would call Gmail API.
  renderGmailChart();
}

function fetchDriveSpaceInfo() {
  // Real implementation would call Drive API.
  renderDriveChart();
}

// Expose functions globally for the HTML script to call after sign-in.
window.fetchGmailActivity = fetchGmailActivity;
window.fetchDriveSpaceInfo = fetchDriveSpaceInfo;

// Render charts on page load for demo purposes.
document.addEventListener("DOMContentLoaded", () => {
  renderGmailChart();
  renderDriveChart();
});