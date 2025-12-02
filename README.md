## Todo Mobile App (React Native + FastAPI)

**Todo Mobile App** is a full‑stack example project that demonstrates how to build a modern mobile todo application with a **React Native (Expo)** frontend and a **FastAPI** backend.

It includes JWT authentication, a clean mobile UI, and a small but realistic REST API with proper error handling, logging, and database persistence.

---

### Screenshots

All screenshots are stored under `assets/` and are referenced here using relative paths so they render on GitHub.

- **Login**

  ![Login Screen](assets/login%20page.png)

- **Sign Up**

  ![Sign Up Screen](assets/sign-up%20page.png)

- **Task List / Dashboard**

  ![Task Page](assets/task%20page.png)

- **Add New Task**

  ![Add New Task](assets/add%20new%20task.png)

- **Profile**

  ![Profile Page](assets/profile%20page.png)

---

### Project Structure

```text
.
├── backend/          # FastAPI backend (Todo API)
├── mobile/           # React Native (Expo) mobile app
├── assets/           # App screenshots for README
├── SETUP.md          # Detailed setup & troubleshooting
├── QUICK_START.md    # Short run‑it-now guide
└── README.md         # This file
```

- **Backend details**: see `backend/README.md`
- **Mobile app details**: see `mobile/README.md`

---

### Features

- **Authentication**
  - Email/password signup & login
  - JWT‑based auth with token expiry (~24 hours)
  - Protected routes for todos and user profile

- **Todo Management**
  - Create, read, update, delete todos
  - Toggle completion status
  - Per‑user todos stored in SQLite via SQLAlchemy

- **Mobile Experience**
  - React Navigation stack + bottom tabs (`Dashboard`, `Profile`)
  - Pull‑to‑refresh on the dashboard
  - Floating action button for quick todo creation
  - Simple profile view with member‑since date and logout
  - Centralized error handling and friendly error messages

- **Architecture & Robustness**
  - Clean separation between backend (`backend/`) and app (`mobile/`)
  - Centralized API client with Axios and interceptors
  - Centralized auth service and React Context for auth state
  - Structured error logging on both backend and mobile

---

### Tech Stack

- **Backend**
  - FastAPI
  - SQLAlchemy + SQLite
  - JWT via `python-jose`
  - Password hashing via `passlib[bcrypt]`
  - Uvicorn ASGI server

- **Mobile**
  - React Native (Expo)
  - React Navigation (stack + bottom tabs)
  - Axios for HTTP requests
  - AsyncStorage (via a small `storage` utility) for token persistence
  - React Context API for authentication state

---

### Getting Started

#### 1. Prerequisites

- **Backend**
  - Python **3.8+**
  - `pip`

- **Mobile**
  - Node.js **16+** and `npm`
  - Expo CLI (`npm install -g expo-cli`)
  - Android emulator, iOS simulator, or a physical device with **Expo Go** installed

For more detailed environment instructions, check `SETUP.md`.

---

### Backend Setup (FastAPI)

From the project root:

```bash
cd backend

# (Recommended) create and activate a virtualenv
python -m venv venv
# Windows
venv\Scripts\activate
# macOS / Linux
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the API server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Once running:

- API base URL: `http://localhost:8000`
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

The first run will create a local **SQLite** database (e.g. `todo_app.db`).

---

### Mobile App Setup (Expo / React Native)

In a **separate terminal** from the project root:

```bash
cd mobile

# Install dependencies
npm install
```

Then **configure the API base URL** in `src/services/api.js`:

- **Android emulator**: `http://10.0.2.2:8000`
- **iOS simulator**: `http://localhost:8000`
- **Physical device (Expo Go)**: `http://YOUR_COMPUTER_IP:8000`
  - Your phone and computer must be on the same network

Now start the Expo development server:

```bash
npm start
```

From the Expo CLI / browser UI:

- Press **`a`** to run on Android emulator
- Press **`i`** to run on iOS simulator (macOS only)
- Or scan the QR code with the **Expo Go** app on your phone

For a super concise walkthrough, see `QUICK_START.md`.

---

### API Overview

All todo and user endpoints are **protected** and require a Bearer token (JWT).

- **Auth**
  - `POST /api/auth/signup` – register a new user
  - `POST /api/auth/login` – obtain JWT access token (OAuth2 password flow)

- **Todos** (requires `Authorization: Bearer <token>`)
  - `GET /api/todos` – list current user’s todos
  - `POST /api/todos` – create a new todo
  - `PUT /api/todos/{id}` – update title/description/completed
  - `PATCH /api/todos/{id}/toggle` – toggle completion state
  - `DELETE /api/todos/{id}` – delete a todo

- **User** (requires `Authorization: Bearer <token>`)
  - `GET /api/users/me` – current user profile

For full schemas and responses, use Swagger UI at `http://localhost:8000/docs`.

---

### How the Mobile App Works

At a high level:

1. **Auth flow**
   - `LoginScreen` and `SignupScreen` call `authService` (`mobile/src/services/auth.js`).
   - On successful login, the JWT token is stored via the `storage` utility.
   - An Axios interceptor attaches the token as a Bearer header for all API calls.

2. **Navigation & Screens**
   - `App.js` wraps the app with `AuthProvider` and `ErrorBoundary`.
   - `AppNavigator` decides between the **Auth stack** (`Login`, `Signup`) and **Main tabs** (`Dashboard`, `Profile`) based on auth state.

3. **Todos**
   - `DashboardScreen` fetches `/api/todos`, renders a list of `TodoItem`s, and uses `TodoForm` for creation.
   - Pull‑to‑refresh re‑loads the list; toggling / deleting updates it in place.

4. **Profile**
   - `ProfileScreen` uses the auth context’s current user and logout function.
   - Displays email and created‑at date; logout clears the token and resets auth state.

---

### Development Notes

- **CORS** is open (`allow_origins=["*"]`) for ease of local/mobile development. In production you should restrict this.
- **JWT secret & security**
  - The backend keeps its secret and expiry configuration in the auth module.
  - Change the secret key and harden configuration before deploying anywhere public.
- **Error Handling**
  - Backend: centralized exception handlers that return a consistent JSON error shape.
  - Mobile: errors from Axios are normalized via `createErrorReport` and surfaced through `ErrorMessage` components.

---

### Running in Development (Summary)

1. Start backend (`backend/`): `uvicorn app.main:app --reload --host 0.0.0.0 --port 8000`
2. Start mobile (`mobile/`): `npm start`
3. Configure `src/services/api.js` so the app can reach your backend.
4. On the app: **Sign up → Log in → Manage todos → View profile → Logout**.

For more detailed setup and troubleshooting (network issues, common Expo pitfalls), open `SETUP.md` and `QUICK_START.md`.

---

### License

This project is licensed under the **MIT License**.

You are free to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the software, subject to the conditions in the MIT License.

See the `LICENSE` file in the repository root for the full text.
