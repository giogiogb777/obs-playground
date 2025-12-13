const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

// Mock Data
let posts = [
  { id: 1, title: 'First Post', content: 'This is my first post', userId: 1 },
  { id: 2, title: 'Second Post', content: 'Learning Node.js', userId: 2 },
  { id: 3, title: 'Third Post', content: 'Express is awesome', userId: 1 },
  { id: 4, title: 'Fourth Post', content: 'Building REST APIs', userId: 3 },
  { id: 5, title: 'Fifth Post', content: 'JavaScript everywhere', userId: 2 },
  { id: 6, title: 'Sixth Post', content: 'Backend development', userId: 1 },
  { id: 7, title: 'Seventh Post', content: 'Node.js performance', userId: 3 },
  { id: 8, title: 'Eighth Post', content: 'Async programming', userId: 2 }
];

let users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', age: 28 },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 32 },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 25 },
  { id: 4, name: 'Alice Williams', email: 'alice@example.com', age: 30 },
  { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', age: 27 },
  { id: 6, name: 'Diana Prince', email: 'diana@example.com', age: 29 },
  { id: 7, name: 'Eve Davis', email: 'eve@example.com', age: 31 },
  { id: 8, name: 'Frank Miller', email: 'frank@example.com', age: 26 }
];

const comments = [
  { id: 1, postId: 1, userId: 2, text: 'Great post!' },
  { id: 2, postId: 1, userId: 3, text: 'Thanks for sharing' },
  { id: 3, postId: 2, userId: 1, text: 'Very informative' },
  { id: 4, postId: 3, userId: 2, text: 'I agree completely' },
  { id: 5, postId: 4, userId: 3, text: 'Excellent content' },
  { id: 6, postId: 5, userId: 1, text: 'Keep it up!' },
  { id: 7, postId: 6, userId: 2, text: 'Well written' },
  { id: 8, postId: 7, userId: 1, text: 'Interesting perspective' },
  { id: 9, postId: 8, userId: 3, text: 'Good explanation' },
  { id: 10, postId: 2, userId: 3, text: 'Looking forward to more' }
];

const likes = [
  { id: 1, postId: 1, userId: 2 },
  { id: 2, postId: 1, userId: 3 },
  { id: 3, postId: 2, userId: 1 },
  { id: 4, postId: 2, userId: 3 },
  { id: 5, postId: 3, userId: 2 },
  { id: 6, postId: 4, userId: 1 },
  { id: 7, postId: 5, userId: 3 },
  { id: 8, postId: 6, userId: 2 },
  { id: 9, postId: 7, userId: 1 },
  { id: 10, postId: 8, userId: 3 }
];

// GET endpoints
app.get('/get-posts/:id', (req, res) => {
  res.json(posts.filter(({ userId }) => userId == req.params.id));
});

app.get('/get-users', (req, res) => {
  res.json(users);
});

app.get('/get-comments/:id', (req, res) => {
  res.json(comments.filter(({ postId }) => postId == req.params.id));
});

app.get('/get-likes', (req, res) => {
  res.json(likes.filter(({ postId }) => postId == req.params.id));
});

// POST endpoint to create a new user
app.post('/users', (req, res) => {
  const { name, email, age } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Name and email are required'
    });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email,
    age: age || null
  };

  users.push(newUser);

  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: newUser
  });
});

// PUT endpoint to update a user
app.put('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const { name, email, age } = req.body;

  const userIndex = users.findIndex(user => user.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  if (name) users[userIndex].name = name;
  if (email) users[userIndex].email = email;
  if (age !== undefined) users[userIndex].age = age;

  res.json({
    success: true,
    message: 'User updated successfully',
    data: users[userIndex]
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('\nAvailable endpoints:');
  console.log(`  GET  http://localhost:${PORT}/getPosts`);
  console.log(`  GET  http://localhost:${PORT}/getUsers`);
  console.log(`  GET  http://localhost:${PORT}/getComments`);
  console.log(`  GET  http://localhost:${PORT}/getLikes`);
  console.log(`  POST http://localhost:${PORT}/users`);
  console.log(`  PUT  http://localhost:${PORT}/users/:id`);
});


// Get users