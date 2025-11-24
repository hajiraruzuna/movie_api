const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const movieRoutes = require('./routes/movieRoutes');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/movies', movieRoutes);
app.get('/', (req, res) => {
  res.send('Welcome to the Movie API');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
