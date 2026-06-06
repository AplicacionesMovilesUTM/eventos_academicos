require('dotenv').config();

const app = require('./app');
const { initializeDatabase } = require('./database/init');

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await initializeDatabase();

    app.listen(PORT, () => {
      console.log(`sevidor http://localhost:${PORT}`);
      console.log(`endPoint listar todo http://localhost:${PORT}/api/eventos`);
    });
  } catch (error) {
    console.error('No fue posible inicializar la base de datos');
    console.error(error);
    process.exit(1);
  }
}

startServer();
