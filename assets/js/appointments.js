// Appointment management functionality

// Appointment data (Sample Data)
let appointments = [
  { name: "Janus Calarion", reason: "Headache", schedule:"Aug 5, 10:00AM", status: "Pending", declineReason: "" },
  { name: "Cegie Villaruel", reason: "Fever", schedule: "Aug 5, 11:00AM", status: "Done", declineReason: "" },
  { name: "Louivic Valdez", reason: "Cough",  schedule: "Aug 6, 9:00AM", status: "Pending", declineReason: "" },
];

function renderAppointments(list) {
  const tbody = document.getElementById("appointmentBody");
  if (!tbody) return;

  tbody.innerHTML = "";

  list.forEach((app, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${app.name}</td>
      <td>${app.reason}</td>
      <td>${app.schedule}</td>
      <td>
        ${app.status}
        ${app.status === "Declined" && app.declineReason ? `<br><small>Reason: ${app.declineReason}</small>` : ""}
      </td>
      <td>
        ${app.status === "Pending" ? `
          <button class="accept-btn" onclick="acceptAppointment(${index})">Accept</button>
          <button class="decline-btn" onclick="declineAppointment(${index})">Decline</button>
        ` : ""}
      </td>
    `;
    tbody.appendChild(row);
  });
}

function filterAppointments() {
  const searchBox = document.getElementById("searchBox");
  if (!searchBox) return;

  const keyword = searchBox.value.toLowerCase();
  const filtered = appointments.filter(app => app.name.toLowerCase().includes(keyword));
  renderAppointments(filtered);
}

function filterByStatus(status) {
  document.querySelectorAll(".tab").forEach(btn => btn.classList.remove("active"));
  const activeTab = Array.from(document.querySelectorAll(".tab"))
    .find(btn => btn.innerText === status || (status === "All" && btn.innerText === "All"));
  if (activeTab) activeTab.classList.add("active");

  let filtered;
  if (status === "All") {
    filtered = appointments;
  } else if (status === "Today") {
    filtered = appointments.filter(app => app.schedule.includes("Aug 5"));
  } else {
    filtered = appointments.filter(app => app.status === status);
  }
  renderAppointments(filtered);
}

function acceptAppointment(index) {
  appointments[index].status = "Accepted";
  renderAppointments(appointments);
}

function declineAppointment(index) {
  const reason = prompt("Please enter a reason for declining this appointment:");
  if (reason && reason.trim() !== "") {
    appointments[index].status = "Declined";
    appointments[index].declineReason = reason;
    renderAppointments(appointments);
  } else {
    alert("Decline reason is required.");
  }
}

// Initialize appointments on page load
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("appointmentBody")) {
    renderAppointments(appointments);
  }
});