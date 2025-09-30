// Resident add/delete
function updateResidentSummaryAndChart() {
  // Use main-table for summary
  const rows = document.querySelectorAll(".main-table tbody tr");
  let population = 0, male = 0, female = 0, voters = 0;
  rows.forEach(row => {
    population++;
    const gender = row.children[3].textContent.trim().toLowerCase();
    if (gender === "male") male++;
    if (gender === "female") female++;
    const voter = row.children[5].textContent.trim().toLowerCase();
    if (voter === "yes") voters++;
  });
  document.getElementById("populationCount").textContent = population;
  document.getElementById("maleCount").textContent = male;
  document.getElementById("femaleCount").textContent = female;
  document.getElementById("voterCount").textContent = voters;

  // Also update dashboard summary (no table, just numbers)
  document.getElementById("dashboardPopulationCount").textContent = population;
  document.getElementById("dashboardMaleCount").textContent = male;
  document.getElementById("dashboardFemaleCount").textContent = female;
  document.getElementById("dashboardVoterCount").textContent = voters;

  // Pie chart in resident section
  if (window.residentPieChart) window.residentPieChart.destroy();
  const ctx = document.getElementById("residentPieChart").getContext("2d");
  window.residentPieChart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Male", "Female", "Registered Voters"],
      datasets: [{
        data: [male, female, voters],
        backgroundColor: ["#339af0", "#f6ae2d", "#6ec207"]
      }]
    },
    options: {
      responsive: false,
      plugins: { legend: { position: "bottom" } }
    }
  });
}

// Event delegation for delete buttons in both tables
document.addEventListener("DOMContentLoaded", () => {
  // Add Resident with prompt
  document.querySelectorAll("#resident button")[0]?.addEventListener("click", () => {
    const firstName = prompt("Enter First Name:");
    if (!firstName) return;
    const lastName = prompt("Enter Last Name:");
    if (!lastName) return;
    const age = prompt("Enter Age:");
    if (!age) return;
    const gender = prompt("Enter Gender (Male/Female):");
    if (!gender) return;
    const address = prompt("Enter Address:");
    if (!address) return;
    const voter = prompt("Registered Voter? (Yes/No):");
    if (!voter) return;

    const table = document.querySelector(".main-table tbody");
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${firstName}</td>
      <td>${lastName}</td>
      <td>${age}</td>
      <td>${gender}</td>
      <td>${address}</td>
      <td>${voter}</td>
      <td><button class="delete-resident-btn">Delete</button></td>
    `;
    table.appendChild(row);
    updateResidentSummaryAndChart();
  });

  // Delete resident by row (main table)
  document.querySelector(".main-table tbody").addEventListener("click", function(e) {
    if (e.target.classList.contains("delete-resident-btn")) {
      e.target.closest("tr").remove();
      updateResidentSummaryAndChart();
    }
  });

  // Delete resident by row (dashboard table)
  document.querySelector(".dashboard-table tbody").addEventListener("click", function(e) {
    if (e.target.classList.contains("delete-resident-btn")) {
      // Find index of row in dashboard table
      const row = e.target.closest("tr");
      const idx = Array.from(row.parentNode.children).indexOf(row);
      document.querySelectorAll(".main-table tbody tr")[idx]?.remove();
      updateResidentSummaryAndChart();
    }
  });

  // Initial summary and chart
  updateResidentSummaryAndChart();

  // Request delete buttons
  document.querySelectorAll("#request .scrollable button").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.previousElementSibling?.remove();
      btn.remove();
    });
  });

  // Event add
  document.querySelector("#events .events button")?.addEventListener("click", () => {
    const scrollable = document.querySelector("#events .events .scrollable");
    const p = document.createElement("p");
    p.textContent = "New Event";
    const delBtn = document.createElement("button");
    delBtn.textContent = "delete";
    delBtn.addEventListener("click", () => {
      p.remove();
      delBtn.remove();
    });
    scrollable.appendChild(p);
    scrollable.appendChild(delBtn);
  });

  // Event delete buttons
  document.querySelectorAll("#events .scrollable button").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.previousElementSibling?.remove();
      btn.remove();
    });
  });
});