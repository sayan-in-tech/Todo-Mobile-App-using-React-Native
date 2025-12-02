# Quick Start Guide

## Step 1: Start the Backend Server

Open a terminal and run:

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

✅ Backend is now running! You can test it at: http://localhost:8000/docs

## Step 2: Start the Mobile App

Open a **NEW** terminal window and run:

```bash
cd mobile
npm install
npm start
```

This will:
1. Install all dependencies
2. Start the Expo development server
3. Show a QR code and options

## Step 3: Run on Your Device

### Option A: Android Emulator
- Press `a` in the Expo terminal
- Make sure Android emulator is running

### Option B: iOS Simulator (Mac only)
- Press `i` in the Expo terminal

### Option C: Physical Device
1. Install **Expo Go** app from App Store (iOS) or Play Store (Android)
2. Scan the QR code shown in the terminal
3. **IMPORTANT**: Update `mobile/src/services/api.js` - change `localhost` to your computer's IP address
   - Find your IP: 
     - Windows: `ipconfig` (look for IPv4 Address)
     - Mac/Linux: `ifconfig` or `ip addr`
   - Example: `http://192.168.1.100:8000`

## Step 4: Test the App

1. **Sign Up**: Create a new account
2. **Login**: Use your credentials
3. **Dashboard**: Create todos, toggle completion, delete todos
4. **Profile**: View your account details

## Common Issues

### "Network Error" or "Connection Refused"
- Make sure backend is running (Step 1)
- Check API URL in `mobile/src/services/api.js`
- For Android emulator: use `http://10.0.2.2:8000`
- For physical device: use your computer's IP address

### "Module not found" errors
- Run `npm install` again in the mobile directory
- Delete `node_modules` and `package-lock.json`, then run `npm install`

### Backend won't start
- Make sure Python 3.8+ is installed
- Check if port 8000 is already in use
- Try: `pip install --upgrade -r requirements.txt`

## Need Help?

Check the full setup guide in `SETUP.md` for detailed troubleshooting.

