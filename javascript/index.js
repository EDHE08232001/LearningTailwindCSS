const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve everything in src/ (HTML, CSS, images)
app.use(express.static(path.join(__dirname, '..', 'src')));

// Fall back to the main page for any other route
app.get('*', (req, res) => {
  res.sendFile(path.resolve(__dirname, '..', 'src', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
