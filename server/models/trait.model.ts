import mongoose from 'mongoose';

const traitSchema = new mongoose.Schema(
  {
    id: String,
    name: String,
    description: String
  },
  {
    collection: 'traits',
    strictQuery: true
  }
);

export default mongoose.model('Trait', traitSchema);


