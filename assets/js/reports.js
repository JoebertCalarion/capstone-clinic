// Reports functionality

// REPORT DATA (Dummy)
let reportData = [
  { name: "Janus Calarion", date: "2025-08-05", reason: "Fever", status: "Cleared" },
  { name: "Joshua Batiancila", date: "2025-08-03", reason: "Headache", status: "Under Observation" },
  { name: "Louivic Marie Valdez", date: "2025-07-30", reason: "Cough", status: "Cleared" },
];

// Render table rows
function renderReports(data) {
  const tableBody = document.getElementById("reportTableBody");
  if (!tableBody) return;

  tableBody.innerHTML = ""; // Clear existing rows

  if (data.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="4" style="text-align:center;">No results found</td></tr>`;
    return;
  }

  data.forEach(item => {
    const row = `
      <tr>
        <td>${item.name}</td>
        <td>${item.date}</td>
        <td>${item.reason}</td>
        <td>${item.status}</td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

// Search by name
function searchByName() {
  const searchInput = document.getElementById("searchName");
  if (!searchInput) return;

  const input = searchInput.value.toLowerCase();
  const filteredData = reportData.filter(item =>
    item.name.toLowerCase().includes(input)
  );
  renderReports(filteredData);
}

// Filter dropdown
function filterReports() {
  const filterSelect = document.getElementById("reportFilter");
  if (!filterSelect) return;

  const filter = filterSelect.value;
  let filteredData = reportData;

  if (filter === "August") {
    filteredData = reportData.filter(item => item.date.startsWith("2025-08"));
  } else if (filter === "Sick Leave" || filter === "Fit to Work") {
    filteredData = reportData.filter(item => item.type === filter);
  }

  renderReports(filteredData);
}

// Print report
function printReport() {
  window.print();
}

// Auto-render on page load
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("reportTableBody")) {
    renderReports(reportData);
  }
});