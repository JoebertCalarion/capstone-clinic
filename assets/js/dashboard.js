// Dashboard functionality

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
    const todayCountEl = document.getElementById("todayCount");
    const checkedCountEl = document.getElementById("checkedCount");
    const pendingCountEl = document.getElementById("pendingCount");

    if (todayCountEl) todayCountEl.innerText = appointments.length;
    if (checkedCountEl) checkedCountEl.innerText = appointments.filter(a => a.status.includes("Checked In")).length;
    if (pendingCountEl) pendingCountEl.innerText = appointments.filter(a => a.status === "Pending").length;
  }

  function renderAppointmentTable() {
    const table = document.getElementById("appointmentTable");
    if (!table) return;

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

  // QR Code Scanner functionality
  const startScanBtn = document.getElementById("startScanBtn");
  if (startScanBtn) {
    startScanBtn.addEventListener("click", () => {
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
  }
});