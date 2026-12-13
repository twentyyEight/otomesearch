import 'dotenv/config';

import cors from 'cors';
import express from 'express';
import connectDB from './db.js';

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(cors());

try {
  await connectDB();

  app.listen(port, () => {
    console.log(`>>>> Servidor escuchando en el puerto ${port}.`);
  });
} catch (error) {
  console.error('No se pudo iniciar el servidor:', error);
  process.exitCode = 1;
}
