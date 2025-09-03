import express from 'express';
import gtfsRoutes from './routes/gtfsRoutes.js';

const app = express();
const port = process.env.PORT || 3000;

app.use('/', gtfsRoutes);

app.listen(port, () => {
  console.log(`Servidor en http://localhost:${port}/`);
});
