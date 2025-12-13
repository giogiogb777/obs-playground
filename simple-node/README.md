# Simple Node.js Server

A simple REST API server with mock data.

## Installation

```bash
npm install
```

## Running the Server

Development mode with nodemon (auto-restart on changes):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

### GET Endpoints

- **GET /getPosts** - Get all posts
- **GET /getUsers** - Get all users
- **GET /getComments** - Get all comments
- **GET /getLikes** - Get all likes

### POST/PUT Endpoints

- **POST /users** - Create a new user
  ```json
  {
    "name": "New User",
    "email": "user@example.com",
    "age": 25
  }
  ```

- **PUT /users/:id** - Update a user by ID
  ```json
  {
    "name": "Updated Name",
    "email": "updated@example.com",
    "age": 30
  }
  ```

## Testing the API

You can test the endpoints using curl, Postman, or any HTTP client:

```bash
# Get all posts
curl http://localhost:3000/getPosts

# Get all users
curl http://localhost:3000/getUsers

# Create a new user
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","age":25}'

# Update a user
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name","age":30}'
```
