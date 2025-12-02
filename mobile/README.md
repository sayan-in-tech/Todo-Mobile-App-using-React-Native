# Todo Mobile App

React Native mobile application built with Expo for managing todos.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Update API URL in `src/services/api.js`:
   - For Android emulator: `http://10.0.2.2:8000`
   - For iOS simulator: `http://localhost:8000`
   - For physical device: `http://YOUR_COMPUTER_IP:8000`

3. Start the Expo development server:
```bash
npm start
```

4. Run on your device:
   - Press `a` for Android
   - Press `i` for iOS
   - Scan QR code with Expo Go app on physical device

## Features

- User authentication (Signup/Login)
- Create, read, update, and delete todos
- Toggle todo completion status
- User profile management
- Secure token storage
- Pull-to-refresh on dashboard

## Project Structure

```
mobile/
├── src/
│   ├── screens/          # Screen components
│   ├── components/       # Reusable components
│   ├── navigation/       # Navigation configuration
│   ├── services/         # API and auth services
│   ├── context/          # React Context providers
│   └── utils/            # Utility functions
├── App.js                # App entry point
└── package.json
```


