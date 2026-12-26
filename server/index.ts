import 'dotenv/config';

import cors from 'cors';
import express from 'express';
import connectDB from './db.ts';
import otomeRoutes from './routes/otome.routes.ts';
import tagRoutes from './routes/tags.routes.ts'

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(cors());
app.use('/api/otomes', otomeRoutes);
app.use('/api/tags', tagRoutes);

try {
  await connectDB();

  app.listen(port, () => {
    console.log(`>>>> Servidor escuchando en el puerto ${port}.`);
  });
} catch (error) {
  console.error('No se pudo iniciar el servidor:', error);
  process.exitCode = 1;
}
