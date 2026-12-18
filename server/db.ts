import mongoose from 'mongoose';

async function connectDB() {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('La variable de entorno MONGO_URI no está definida.');
  }

  await mongoose.connect(mongoUri);
  console.log('>> Conexión a MongoDB establecida.');
}

export default connectDB;
