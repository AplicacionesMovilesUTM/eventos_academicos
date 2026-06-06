const express = require('express');
const cors = require('cors');

const eventoRoutes = require('./routes/eventoRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Hola, somos el grupo 2 ', status: 'ok' });
});

app.use('/api/eventos', eventoRoutes);

app.use(errorHandler);

module.exports = app;
