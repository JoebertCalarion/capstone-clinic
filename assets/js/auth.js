// Authentication functionality

// ADMIN LOGIN 
document.getElementById("adminLoginForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("adminEmailLogin").value;
  const password = document.getElementById("adminPasswordLogin").value;

  const storedAdmin = JSON.parse(localStorage.getItem("ctu_admin"));

  if (storedAdmin && storedAdmin.email === email && storedAdmin.password === password) {
    alert("Admin login successful!");
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid admin credentials.");
  }
});

// ADMIN REGISTER 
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

// Logout function
function logout() {
  if (confirm("Are you sure you want to log out?")) {
    localStorage.removeItem("adminLoggedIn");
    window.location.href = "login.html";
  }
}