// Archive functionality

// Sample Data (replace with Firebase later)
const archivedAppointments = [
  { name: "Juan Dela Cruz", date: "2025-08-10", status: "Cancelled" }
];

const archivedRecords = [
  { name: "Maria Santos", course: "BSIT 3rd Year", reason: "Graduated" }
];

// Initialize archive page
document.addEventListener("DOMContentLoaded", () => {
  // Render Archived Appointments
  const appointmentsTable = document.getElementById("archivedAppointments");
  if (appointmentsTable) {
    archivedAppointments.forEach(app => {
      appointmentsTable.innerHTML += `
        <tr>
          <td>${app.name}</td>
          <td>${app.date}</td>
          <td>${app.status}</td>
          <td><button onclick="restoreItem('appointment', '${app.name}')">Restore</button></td>
        </tr>
      `;
    });
  }

  // Render Archived Student Records
  const recordsTable = document.getElementById("archivedRecords");
  if (recordsTable) {
    archivedRecords.forEach(rec => {
      recordsTable.innerHTML += `
        <tr>
          <td>${rec.name}</td>
          <td>${rec.course}</td>
          <td>${rec.reason}</td>
          <td><button onclick="restoreItem('record', '${rec.name}')">Restore</button></td>
        </tr>
      `;
    });
  }
});

// Restore Function
function restoreItem(type, name) {
  alert(`${type} for ${name} has been restored!`);
  // Later connect with Firebase to move data back
}