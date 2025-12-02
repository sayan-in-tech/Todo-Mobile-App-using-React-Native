# Setup Guide

## Prerequisites

- Python 3.8+ (for backend)
- Node.js 16+ and npm (for mobile app)
- Expo CLI (install globally: `npm install -g expo-cli`)

## Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create a virtual environment (recommended):
```bash
python -m venv venv
```

3. Activate virtual environment:
   - Windows: `venv\Scripts\activate`
   - macOS/Linux: `source venv/bin/activate`

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Run the server:
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at:
- `http://localhost:8000`
- API Documentation: `http://localhost:8000/docs`

## Mobile App Setup

1. Navigate to mobile directory:
```bash
cd mobile
```

2. Install dependencies:
```bash
npm install
```

3. **IMPORTANT**: Update the API URL in `src/services/api.js`:
   - For Android emulator: `http://10.0.2.2:8000`
   - For iOS simulator: `http://localhost:8000`
   - For physical device: Replace `localhost` with your computer's IP address (e.g., `http://192.168.1.100:8000`)

4. Start Expo development server:
```bash
npm start
```

5. Run on your device:
   - Press `a` to open in Android emulator
   - Press `i` to open in iOS simulator
   - Scan the QR code with Expo Go app on your physical device

## Testing the Application

1. Start the backend server first
2. Start the mobile app
3. Create a new account using the Signup screen
4. Login with your credentials
5. Create, update, and delete todos from the Dashboard
6. View your profile and logout from the Profile screen

## Troubleshooting

### Backend Issues
- Make sure port 8000 is not already in use
- Check that all dependencies are installed correctly
- Verify the database file (`todo_app.db`) is created in the backend directory

### Mobile App Issues
- Make sure the backend is running before starting the mobile app
- Verify the API URL matches your setup (emulator vs physical device)
- For physical devices, ensure your phone and computer are on the same network
- Check that CORS is enabled in the backend (it is by default)

### Network Issues
- If using a physical device, make sure your computer's firewall allows connections on port 8000
- For Android emulator, use `10.0.2.2` instead of `localhost`
- For iOS simulator, `localhost` should work fine


