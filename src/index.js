console.log('Starting server...');
const express = require('express');
console.log('Express required.');
const path = require('path');

const app = express();
console.log('App created.');
const port = 3000;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, '../public')));

const gadgets = require('./gadgets.json');

// API endpoint to get all gadgets
app.get('/api/gadgets', (req, res) => {
  res.json(gadgets);
});

// API endpoint to get a single gadget by id
app.get('/api/gadgets/:id', (req, res) => {
  const gadgetId = parseInt(req.params.id, 10);
  const gadget = gadgets.find(g => g.id === gadgetId);
  if (gadget) {
    res.json(gadget);
  } else {
    res.status(404).send('Gadget not found');
  }
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
