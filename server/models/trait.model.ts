import mongoose from 'mongoose';

const traitSchema = new mongoose.Schema(
  {
    name: String,
    description: String
  },
  {
    collection: 'traits',
    strictQuery: true
  }
);

export default mongoose.model('Trait', traitSchema);


