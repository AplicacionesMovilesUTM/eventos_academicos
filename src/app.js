const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const eventoRoutes = require('./routes/eventoRoutes');
const errorHandler = require('./middlewares/errorHandler');
const swaggerOptions = require('./docs/swagger');

const app = express();
const swaggerSpec = swaggerJsdoc(swaggerOptions);

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Hola, somos el grupo 2 ', status: 'ok' });
});

app.get('/api-docs.json', (req, res) => {
  res.json(swaggerSpec);
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api/eventos', eventoRoutes);

app.use(errorHandler);

module.exports = app;
