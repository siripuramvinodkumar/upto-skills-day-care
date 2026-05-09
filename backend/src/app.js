const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const daycareRoutes = require('./routes/daycare.routes');
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/daycares', daycareRoutes);


app.get('/', (req, res) => {
  res.send('API is running');
});

module.exports = app;