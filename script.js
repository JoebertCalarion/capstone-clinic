

// Mobile Navigation Toggle
function toggleMenu() {
  const sidebarNav = document.querySelector('.sidebar-nav');
  sidebarNav.classList.toggle('active');
}

// ADMIN LOGIN 
document.getElementById("adminLoginForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("adminEmailLogin").value;
  const password = document.getElementById("adminPasswordLogin").value;

  const storedAdmin = JSON.parse(localStorage.getItem("ctu_admin"));

  if (storedAdmin && storedAdmin.email === email && storedAdmin.password === password) {
    alert("Admin login successful!");
    window.location.href = "dashboard.html"; // or your own admin-dashboard.html
  } else {
    alert("Invalid admin credentials.");
  }
});




 /// ADMIN REGISTER 
document.getElementById("adminRegisterForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const fullName = document.getElementById("adminFullName").value;
  const adminId = document.getElementById("adminId").value;
  const email = document.getElementById("adminEmail").value;
  const password = document.getElementById("adminPassword").value;

  if (!fullName || !adminId || !email || !password) {
    alert("Please fill in all fields.");
    return;
  }

  const admin = {
    fullName,
    adminId,
    email,
    password
  };

  // Save the admin to localStorage
  localStorage.setItem("ctu_admin", JSON.stringify(admin));

  alert("Admin registered successfully!");
  window.location.href = "login.html"; 
});

window.addEventListener("DOMContentLoaded", () => {
  const appointments = [
    { 
      studentId: "822801",
      time: "9:00 AM",
      name: "Janus Calarion",
      reason: "Headache",
      courseYear: "BSIT 3A",
      scheduleDate: "Aug 5, 2025",
      status: "Done"
    },
    { 
      studentId: "822802",
      time: "10:30 AM",
      name: "Cegie Villaruel",
      reason: "Fit to Work",
      courseYear: "BSIT 4C",
      scheduleDate: "Aug 5, 2025",
      status: "Pending"
    },
    { 
      studentId: "822803",
      time: "11:00 AM",
      name: "Louivic Valdez",
      reason: "Back Pain",
      courseYear: "IE 2B",
      scheduleDate: "Aug 5, 2025",
      status: "Done"
    },
    { 
      studentId: "822804",
      time: "11:00 AM",
      name: "Joshua Batiancila",
      reason: "Nalikoy nalat",
      courseYear: "BTLED 1A",
      scheduleDate: "Aug 5, 2025",
      status: "Done"
    }
  ];

  function updateSummary() {
    document.getElementById("todayCount").innerText = appointments.length;
    document.getElementById("checkedCount").innerText = appointments.filter(a => a.status.includes("Checked In")).length;
    document.getElementById("pendingCount").innerText = appointments.filter(a => a.status === "Pending").length;
  }

  function renderAppointmentTable() {
    const table = document.getElementById("appointmentTable");
    table.innerHTML = "";

    appointments.forEach(app => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${app.time}</td>
        <td>${app.name}</td>
        <td>${app.reason}</td>
        <td>${app.status}</td>
      `;
      table.appendChild(row);
    });
  }

  updateSummary();
  renderAppointmentTable();

  document.getElementById("startScanBtn").addEventListener("click", () => {
    const qrReader = document.getElementById("qr-reader");
    const qrResult = document.getElementById("qr-result");

    if (qrReader.style.display === "none" || qrReader.style.display === "") {
      qrReader.style.display = "block";
      qrResult.innerText = "📷 Scanning...";

      const html5QrCode = new Html5Qrcode("qr-reader");

      html5QrCode.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: 250 },
        (decodedText) => {
          html5QrCode.stop().then(() => {
            qrReader.style.display = "none";

            const appointment = appointments.find(app => app.studentId === decodedText);

            if (appointment) {
              appointment.status = "Check-in successful ✅";

              qrResult.innerHTML = `
                <p><strong>Student Name:</strong> ${appointment.name}</p>
                <p><strong>Appointment Type:</strong> ${appointment.reason}</p>
                <p><strong>Course/Year level:</strong> ${appointment.courseYear}</p>
                <p><strong>Schedule:</strong> ${appointment.scheduleDate} – ${appointment.time}</p>
                <p><strong>Status:</strong> ${appointment.status}</p>
              `;

              alert(`Check-in successful for ${appointment.name}!`);

              updateSummary();
              renderAppointmentTable();
            } else {
              qrResult.innerText = `❌ No appointment found for scanned code: ${decodedText}`;
              alert("Appointment not found for scanned QR code.");
            }
          }).catch(err => {
            console.error("Failed to stop scanning", err);
            qrResult.innerText = "⚠️ Error stopping scanner.";
          });
        },
        (errorMessage) => {
          console.log("Scanning error:", errorMessage);
        }
      ).catch(err => {
        qrResult.innerText = `❌ Unable to start scanning: ${err}`;
      });
    } else {
      qrReader.style.display = "none";
      qrResult.innerText = "";
    }
  });
});


// Appointment  (Sample Data)
let appointments = [
  { name: "Janus Calarion", reason: "Headache", schedule:"Aug 5, 10:00AM", status: "Pending", declineReason: "" },
  { name: "Cegie Villaruel", reason: "Fever", schedule: "Aug 5, 11:00AM", status: "Done", declineReason: "" },
  { name: "Louivic Valdez", reason: "Cough",  schedule: "Aug 6, 9:00AM", status: "Pending", declineReason: "" },
];

function renderAppointments(list) {
  const tbody = document.getElementById("appointmentBody");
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
  const keyword = document.getElementById("searchBox").value.toLowerCase();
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

// Init
document.addEventListener("DOMContentLoaded", () => {
  renderAppointments(appointments);
});

// Visit History Data
const visits = [
  { date: "Aug 5, 2025", time: "10:00 AM", reason: "Fever", status: "Cleared" },
  { date: "July 20, 2025", time: "9:30 AM", reason: "Headache", status: "Under Observation" }
];

function renderMedicalVisits() {
  const tbody = document.getElementById("visitTable");
  if (!tbody) return;

  tbody.innerHTML = "";

  visits.forEach(visit => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${visit.date}</td>
      <td>${visit.time}</td>
      <td>${visit.reason}</td>
      <td class="${visit.status === 'Cleared' ? 'status-cleared' : 'status-observation'}">${visit.status}</td>
      <td><button class="view-btn" onclick="alert('Showing full details...')">View</button></td>
    `;
    tbody.appendChild(row);
  });
}


const studentsData = [
  {
    name: "John Michael Cruz",
    date: "August 5, 2025",
    diagnosis: "Acute Respiratory Infection"
  },
  {
    name: "Maria Santos",
    date: "August 3, 2025",
    diagnosis: "Migraine"
  }
];




// REPORT DATA (Dummy)
let reportData = [
  { name: "Janus Calarion", date: "2025-08-05",  reason: "Fever", status: "Cleared" },
  { name: "Joshua Batiancila", date: "2025-08-03", reason: "Headache", status: "Under Observation" },
  { name: "Louivic Marie Valdez", date: "2025-07-30", reason: "Cough", status: "Cleared" },
];

// Render table rows
function renderReports(data) {
  const tableBody = document.getElementById("reportTableBody");
  tableBody.innerHTML = ""; // Clear existing rows

  if (data.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="5" style="text-align:center;">No results found</td></tr>`;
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
  const input = document.getElementById("searchName").value.toLowerCase();
  const filteredData = reportData.filter(item =>
    item.name.toLowerCase().includes(input)
  );
  renderReports(filteredData);
}

// Filter dropdown
function filterReports() {
  const filter = document.getElementById("reportFilter").value;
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

// Logout
function logout() {
  if (confirm("Are you sure you want to log out?")) {
    localStorage.removeItem("adminLoggedIn");
    window.location.href = "login.html";
  }
}

// Auto-render on page load
document.addEventListener("DOMContentLoaded", () => {
  renderReports(reportData);
});


// Medical record
let editingIndex = null;

const studentData = {
  Janus: { name: "Janus Calarion", studentID: "822801" },
  Cegie: { name: "Cegie Villaruel", studentID: "822802" },
  Louivic: { name: "Louivic Valdez", studentID: "822803" },
  Joshua: { name: "Joshua Batiancila", studentID: "822804" }
};

function searchStudent() {
  const searchValue = document.getElementById("studentSearch").value.trim().toLowerCase();
  let found = false;

  for (let key in studentData) {
    if (studentData[key].name.toLowerCase() === searchValue) {
      document.getElementById("name").value = studentData[key].name;
      document.getElementById("studentID").value = studentData[key].studentID;
      found = true;
      break;
    }
  }

  if (!found) {
    alert("Student not found.");
    document.getElementById("name").value = "";
    document.getElementById("studentID").value = "";
  }
}

function saveRecord() {
  const name = document.getElementById("name").value;
  const studentID = document.getElementById("studentID").value;
  const date = document.getElementById("date").value;
  const diagnosis = document.getElementById("diagnosis").value;
  const course = document.getElementById("courseSelect").value;
  const yearLevel = document.getElementById("yearLevelSelect").value;

  if (!name || !studentID || !date || !diagnosis || !course || !yearLevel) {
    alert("Please fill in all fields including course and year level.");
    return;
  }

  const record = { name, studentID, date, diagnosis, course, yearLevel };
  const records = JSON.parse(localStorage.getItem("records")) || [];

  if (editingIndex !== null) {
    records[editingIndex] = record;
    editingIndex = null;
  } else {
    records.push(record);
  }

  localStorage.setItem("records", JSON.stringify(records));
  clearForm();
  loadRecords();
}

function loadRecords() {
  const records = JSON.parse(localStorage.getItem("records")) || [];
  const table = document.getElementById("recordTable");
  table.innerHTML = "";

  records.forEach((record, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${record.name}</td>
      <td>${record.studentID}</td>
      <td>${record.course}</td>
      <td>${record.yearLevel}</td>
      <td>${record.date}</td>
      <td>${record.diagnosis}</td>
      <td>
        <button onclick="editRecord(${index})">Edit</button>
        <button onclick="deleteRecord(${index})">Delete</button>
      </td>
    `;
    table.appendChild(row);
  });
}

function editRecord(index) {
  const records = JSON.parse(localStorage.getItem("records")) || [];
  const record = records[index];

  document.getElementById("name").value = record.name;
  document.getElementById("studentID").value = record.studentID;
  document.getElementById("date").value = record.date;
  document.getElementById("diagnosis").value = record.diagnosis;
  document.getElementById("courseSelect").value = record.course;
  document.getElementById("yearLevelSelect").value = record.yearLevel;

  editingIndex = index;
}
function deleteRecord(index) {
  const records = JSON.parse(localStorage.getItem("records")) || [];
  records.splice(index, 1);
  localStorage.setItem("records", JSON.stringify(records));
  loadRecords();
}


function clearForm() {
  document.getElementById("studentSearch").value = "";
  document.getElementById("name").value = "";
  document.getElementById("studentID").value = "";
  document.getElementById("date").value = "";
  document.getElementById("diagnosis").value = "";
  document.getElementById("courseSelect").value = "";
  document.getElementById("yearLevelSelect").value = "";
}


window.onload = loadRecords;



//Archive 

// Sample Data (replace with Firebase later)
const archivedAppointments = [
  { name: "Juan Dela Cruz", date: "2025-08-10", status: "Cancelled" }
];

const archivedRecords = [
  { name: "Maria Santos", course: "BSIT 3rd Year", reason: "Graduated" }
];

// Render Archived Appointments
const appointmentsTable = document.getElementById("archivedAppointments");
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

// Render Archived Student Records
const recordsTable = document.getElementById("archivedRecords");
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

// Restore Function
function restoreItem(type, name) {
  alert(`${type} for ${name} has been restored!`);
  // Later connect with Firebase to move data back
}


// Navigation indicator system
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".sidebar-nav a");
  const currentPage = window.location.pathname.split("/").pop();
  
  // Check if links exist
  if (links.length > 0) {
    // Remove active class from all links
    links.forEach(link => link.classList.remove("active"));
    
    // Add active class to current page link
    links.forEach(link => {
      const href = link.getAttribute("href");
      if (href === currentPage || (href === "dashboard.html" && currentPage === "")) {
        link.classList.add("active");
      }
    });
  }

  // Check if appointment table exists
  const appointmentTable = document.getElementById("appointmentTable");
  if (appointmentTable) {
    // Ensure the table is populated correctly
    const tbody = appointmentTable.querySelector("tbody");
    if (tbody) {
      tbody.innerHTML = ""; // Clear existing rows if needed
    }
  }
});

// Enhanced navigation with URL matching
function updateActiveNav() {
  const links = document.querySelectorAll(".sidebar-nav a");
  const currentPath = window.location.pathname;
  const currentPage = currentPath.split("/").pop() || "dashboard.html";
  
  links.forEach(link => {
    const href = link.getAttribute("href");
    link.classList.remove("active");
    
    // Exact match for current page
    if (href === currentPage) {
      link.classList.add("active");
    }
    // Handle dashboard as default
    else if (href === "dashboard.html" && (currentPage === "" || currentPage === "dashboard.html")) {
      link.classList.add("active");
    }
  });
}

// Initialize navigation on page load
updateActiveNav();
