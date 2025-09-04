// Navigation functionality

// Mobile Navigation Toggle
function toggleMenu() {
  const sidebarNav = document.querySelector('.sidebar-nav');
  if (sidebarNav) {
    sidebarNav.classList.toggle('active');
  }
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