const express = require('express');
const app = express();
const port = 3001;

app.get('/api/prompts', (req, res) => {
  res.json([{ id: 1, text: 'This is a prompt' }]);
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
