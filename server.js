const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'queries.json');

app.use(bodyParser.json());
app.use(express.static('public')); // Serve static files if needed

// Helper function to read existing queries
function readQueries() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(data);
    } else {
      return [];
    }
  } catch (err) {
    console.error('Error reading queries:', err);
    return [];
  }
}

// Helper function to save queries
function saveQueries(queries) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(queries, null, 2));
  } catch (err) {
    console.error('Error saving queries:', err);
  }
}

// POST endpoint to receive queries
app.post('/api/queries', (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  const queries = readQueries();

  const newQuery = {
    id: queries.length + 1,
    name,
    email,
    subject,
    message,
    receivedAt: new Date().toISOString(),
  };

  queries.push(newQuery);
  saveQueries(queries);

  res.status(201).json({ message: 'Query saved successfully.' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
