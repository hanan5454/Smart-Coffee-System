const express = require('express');
const app = express();
app.use(express.json());
console.log('fdsasajkl');
app.post('/v1/prepare', (req, res) => {
  console.log('Coffee machine command:', req.body);
  res.json({ status: 'brewing', recipe: req.body.recipe_name });
});

app.listen(3000, () => console.log('Mock API on port 3000'));