// Configuration file for the CTU E-Clinic application

const CONFIG = {
  // Application settings
  APP_NAME: 'CTU E-Clinic',
  VERSION: '1.0.0',
  
  // Local storage keys
  STORAGE_KEYS: {
    ADMIN: 'ctu_admin',
    RECORDS: 'records',
    APPOINTMENTS: 'appointments',
    ADMIN_LOGGED_IN: 'adminLoggedIn'
  },
  
  // API endpoints (for future use)
  API: {
    BASE_URL: '',
    ENDPOINTS: {
      LOGIN: '/api/auth/login',
      REGISTER: '/api/auth/register',
      APPOINTMENTS: '/api/appointments',
      RECORDS: '/api/records',
      REPORTS: '/api/reports'
    }
  },
  
  // UI settings
  UI: {
    ITEMS_PER_PAGE: 10,
    ANIMATION_DURATION: 300,
    TOAST_DURATION: 3000
  },
  
  // Course options
  COURSES: [
    'BSIT',
    'BSHM', 
    'IE',
    'BTLED',
    'FISHERIES'
  ],
  
  // Year levels
  YEAR_LEVELS: [
    '1st year',
    '2nd year', 
    '3rd year',
    '4th year'
  ],
  
  // Status options
  STATUS: {
    PENDING: 'Pending',
    ACCEPTED: 'Accepted',
    DECLINED: 'Declined',
    DONE: 'Done',
    CLEARED: 'Cleared',
    UNDER_OBSERVATION: 'Under Observation'
  }
};

// Make config available globally
window.CONFIG = CONFIG;