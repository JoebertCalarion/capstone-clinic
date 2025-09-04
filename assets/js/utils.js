// Utility functions for the CTU E-Clinic application

const Utils = {
  // Local storage helpers
  storage: {
    get: (key) => {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
      } catch (error) {
        console.error('Error getting from localStorage:', error);
        return null;
      }
    },
    
    set: (key, value) => {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (error) {
        console.error('Error setting to localStorage:', error);
        return false;
      }
    },
    
    remove: (key) => {
      try {
        localStorage.removeItem(key);
        return true;
      } catch (error) {
        console.error('Error removing from localStorage:', error);
        return false;
      }
    }
  },
  
  // Date formatting
  formatDate: (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  },
  
  // Time formatting
  formatTime: (time) => {
    if (!time) return '';
    return new Date(`2000-01-01 ${time}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  },
  
  // Form validation
  validateEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },
  
  validateRequired: (value) => {
    return value && value.trim() !== '';
  },
  
  // DOM helpers
  dom: {
    getElementById: (id) => document.getElementById(id),
    
    show: (element) => {
      if (typeof element === 'string') {
        element = document.getElementById(element);
      }
      if (element) element.style.display = 'block';
    },
    
    hide: (element) => {
      if (typeof element === 'string') {
        element = document.getElementById(element);
      }
      if (element) element.style.display = 'none';
    },
    
    toggle: (element) => {
      if (typeof element === 'string') {
        element = document.getElementById(element);
      }
      if (element) {
        element.style.display = element.style.display === 'none' ? 'block' : 'none';
      }
    }
  },
  
  // Notification helpers
  showAlert: (message, type = 'info') => {
    // Simple alert for now, can be enhanced with custom notifications
    alert(message);
  },
  
  showConfirm: (message) => {
    return confirm(message);
  },
  
  // Array helpers
  findById: (array, id, idField = 'id') => {
    return array.find(item => item[idField] === id);
  },
  
  removeById: (array, id, idField = 'id') => {
    const index = array.findIndex(item => item[idField] === id);
    if (index > -1) {
      array.splice(index, 1);
      return true;
    }
    return false;
  },
  
  // String helpers
  capitalize: (str) => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  },
  
  truncate: (str, length = 50) => {
    if (!str || str.length <= length) return str;
    return str.substring(0, length) + '...';
  },
  
  // Debounce function for search inputs
  debounce: (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
};

// Make Utils available globally
window.Utils = Utils;