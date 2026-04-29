const express = require('express');

const app = express();
app.use(express.json());

// Root route – "Hello World"
app.get('/', (req, res) => {
  res.json({ message: 'Hello World 👋' });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'API is live 🚀' });
});

// Sample posts route (for Postman demo)
const posts = [
  { id: 1, title: 'First Post', body: 'Hello from Render!' },
  { id: 2, title: 'Second Post', body: 'Deployed successfully 🎉' },
];

app.get('/api/posts', (req, res) => {
  res.json({ success: true, data: posts });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
