# AI-Based University Environment Monitoring System

A React Native Expo mobile application for monitoring university environments using AI-powered video analysis.

## Features

- **User Authentication**: Login, Sign Up, and Password Reset functionality
- **Video Upload**: Upload videos for environmental analysis (supports MP4, AVI, MOV)
- **Dashboard**: View recent uploads, detected events, and quick access to logs
- **Event Logs**: Browse history of analyzed videos with detected incidents
- **Help Center**: Comprehensive guide on how to use the app
- **About**: Information about the application and development team

## Tech Stack

- **React Native**: Cross-platform mobile development
- **Expo**: Development framework and tooling
- **React Navigation**: Navigation library for screens and tabs
- **JavaScript**: Programming language (no TypeScript)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on your preferred platform:
```bash
# For Android
npm run android

# For iOS (requires macOS)
npm run ios

# For Web
npm run web
```

## Project Structure

```
university-monitoring-app/
├── screens/
│   ├── LoginScreen.js
│   ├── SignUpScreen.js
│   ├── ResetPasswordScreen.js
│   ├── HomeScreen.js
│   ├── UploadScreen.js
│   ├── LogsScreen.js
│   ├── HelpScreen.js
│   └── AboutScreen.js
├── components/
├── App.js
├── package.json
└── README.md
```

## Screens

### Authentication Screens
- **Login**: Email and password authentication
- **Sign Up**: New user registration
- **Reset Password**: Verification code-based password recovery

### Main App Screens
- **Home**: Dashboard with recent uploads and detected events
- **Upload**: Video upload interface with drag & drop support
- **Logs**: Event history with search and filter capabilities
- **Help**: User guide and instructions
- **About**: Application information and credits

## Navigation

The app uses a combination of:
- **Stack Navigator**: For authentication flow
- **Bottom Tab Navigator**: For main app navigation

## Styling

- Clean and modern UI design
- Blue (#4285F4) as primary color
- Card-based layouts with shadows
- Responsive design for various screen sizes

## Development

This project was created using Expo CLI with the blank template and uses JavaScript (not TypeScript) as requested.

To add new features:
1. Create new screen components in the `screens/` directory
2. Add reusable components in the `components/` directory
3. Update navigation in `App.js`

## Version

Version 1.0 | © 2025 FYP Project

## License

This project is part of a Final Year Project (FYP).
