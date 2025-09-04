# CTU E-Clinic Management System

A web-based clinic management system for CTU Bantayan Campus.

## Project Structure

```
Website/
├── assets/
│   ├── css/
│   │   ├── base.css          # Base styles and resets
│   │   ├── auth.css          # Authentication page styles
│   │   ├── dashboard.css     # Dashboard and sidebar styles
│   │   ├── components.css    # Reusable component styles
│   │   └── main.css          # Main CSS file (imports all others)
│   ├── js/
│   │   ├── auth.js           # Authentication functionality
│   │   ├── dashboard.js      # Dashboard functionality
│   │   ├── appointments.js   # Appointment management
│   │   ├── medical-records.js # Medical records management
│   │   ├── reports.js        # Reports functionality
│   │   ├── archive.js        # Archive functionality
│   │   ��── navigation.js     # Navigation and menu functionality
│   │   ├── config.js         # Application configuration
│   │   └── utils.js          # Utility functions
│   └── images/
│       └── README.md         # Images directory documentation
├── login.html                # Admin login page
├── register.html             # Admin registration page
├── dashboard.html            # Main dashboard
├── appointment.html          # Appointment management
├── medical-record.html       # Medical records management
├── reports.html              # Reports page
├── archive.html              # Archive page
├── style.css                 # Legacy CSS file (can be removed)
├── script.js                 # Legacy JS file (can be removed)
└── README.md                 # This file
```

## Features

- **Admin Authentication**: Login and registration system
- **Dashboard**: Overview of appointments and statistics
- **Appointment Management**: Accept, decline, and manage appointments
- **Medical Records**: Student medical record management
- **Reports**: Generate and view reports
- **Archive**: View archived records and appointments
- **QR Code Scanner**: Check-in functionality with QR codes

## File Organization

### CSS Structure
- **base.css**: Contains global resets, base styles, and common elements
- **auth.css**: Styles specific to login and registration pages
- **dashboard.css**: Styles for the main dashboard and sidebar navigation
- **components.css**: Reusable component styles (buttons, forms, tables, etc.)
- **main.css**: Imports all CSS files for easy inclusion

### JavaScript Structure
- **auth.js**: Handles login, registration, and logout functionality
- **dashboard.js**: Dashboard-specific functionality and QR code scanning
- **appointments.js**: Appointment management features
- **medical-records.js**: Medical record CRUD operations
- **reports.js**: Report generation and filtering
- **archive.js**: Archive management
- **navigation.js**: Navigation menu and active state management
- **config.js**: Application configuration and constants
- **utils.js**: Common utility functions and helpers

## Usage

1. Open `login.html` in a web browser to start the application
2. Register as an admin or login with existing credentials
3. Navigate through the different sections using the sidebar menu

## Development

### Adding New Features
1. Add styles to the appropriate CSS file in `assets/css/`
2. Add functionality to the appropriate JS file in `assets/js/`
3. Update HTML files to reference the new modular structure

### Modifying Styles
- Edit the appropriate CSS file based on the component you're styling
- The main.css file automatically imports all CSS files

### Adding New Pages
1. Create the HTML file in the root directory
2. Include the main CSS file: `<link rel="stylesheet" href="assets/css/main.css" />`
3. Include relevant JS files based on functionality needed
4. Update navigation.js if adding to the sidebar menu

## Browser Compatibility

This application works with modern web browsers that support:
- ES6 JavaScript features
- CSS Grid and Flexbox
- Local Storage API
- HTML5 QR Code scanning (for dashboard functionality)

## Future Enhancements

- Database integration (replace localStorage)
- User role management
- Email notifications
- Advanced reporting features
- Mobile responsive improvements
- PWA capabilities