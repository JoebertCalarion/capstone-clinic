// Medical records functionality

let editingIndex = null;

const studentData = {
  Janus: { name: "Janus Calarion", studentID: "822801" },
  Cegie: { name: "Cegie Villaruel", studentID: "822802" },
  Louivic: { name: "Louivic Valdez", studentID: "822803" },
  Joshua: { name: "Joshua Batiancila", studentID: "822804" }
};

function searchStudent() {
  const searchInput = document.getElementById("studentSearch");
  if (!searchInput) return;

  const searchValue = searchInput.value.trim().toLowerCase();
  let found = false;

  for (let key in studentData) {
    if (studentData[key].name.toLowerCase() === searchValue) {
      const nameInput = document.getElementById("name");
      const studentIDInput = document.getElementById("studentID");
      
      if (nameInput) nameInput.value = studentData[key].name;
      if (studentIDInput) studentIDInput.value = studentData[key].studentID;
      found = true;
      break;
    }
  }

  if (!found) {
    alert("Student not found.");
    const nameInput = document.getElementById("name");
    const studentIDInput = document.getElementById("studentID");
    
    if (nameInput) nameInput.value = "";
    if (studentIDInput) studentIDInput.value = "";
  }
}

function saveRecord() {
  const nameInput = document.getElementById("name");
  const studentIDInput = document.getElementById("studentID");
  const dateInput = document.getElementById("date");
  const diagnosisInput = document.getElementById("diagnosis");
  const courseSelect = document.getElementById("courseSelect");
  const yearLevelSelect = document.getElementById("yearLevelSelect");

  if (!nameInput || !studentIDInput || !dateInput || !diagnosisInput || !courseSelect || !yearLevelSelect) {
    alert("Required form elements not found.");
    return;
  }

  const name = nameInput.value;
  const studentID = studentIDInput.value;
  const date = dateInput.value;
  const diagnosis = diagnosisInput.value;
  const course = courseSelect.value;
  const yearLevel = yearLevelSelect.value;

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
  
  if (!table) return;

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

  const nameInput = document.getElementById("name");
  const studentIDInput = document.getElementById("studentID");
  const dateInput = document.getElementById("date");
  const diagnosisInput = document.getElementById("diagnosis");
  const courseSelect = document.getElementById("courseSelect");
  const yearLevelSelect = document.getElementById("yearLevelSelect");

  if (nameInput) nameInput.value = record.name;
  if (studentIDInput) studentIDInput.value = record.studentID;
  if (dateInput) dateInput.value = record.date;
  if (diagnosisInput) diagnosisInput.value = record.diagnosis;
  if (courseSelect) courseSelect.value = record.course;
  if (yearLevelSelect) yearLevelSelect.value = record.yearLevel;

  editingIndex = index;
}

function deleteRecord(index) {
  const records = JSON.parse(localStorage.getItem("records")) || [];
  records.splice(index, 1);
  localStorage.setItem("records", JSON.stringify(records));
  loadRecords();
}

function clearForm() {
  const elements = [
    "studentSearch", "name", "studentID", "date", 
    "diagnosis", "courseSelect", "yearLevelSelect"
  ];

  elements.forEach(id => {
    const element = document.getElementById(id);
    if (element) element.value = "";
  });
}

// Initialize medical records on page load
window.addEventListener("load", () => {
  if (document.getElementById("recordTable")) {
    loadRecords();
  }
});