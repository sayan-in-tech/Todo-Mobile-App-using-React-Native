# Todo API Backend

FastAPI backend for the Todo mobile application.

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Run the server:
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

## API Documentation

Once the server is running, you can access:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login and get JWT token

### Todos (Protected - requires JWT token)
- `GET /api/todos` - Get all todos for current user
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/{id}` - Update a todo
- `PATCH /api/todos/{id}/toggle` - Toggle todo completion
- `DELETE /api/todos/{id}` - Delete a todo

### Users (Protected - requires JWT token)
- `GET /api/users/me` - Get current user profile

## Database

The application uses SQLite database (`todo_app.db`) which is created automatically on first run.


