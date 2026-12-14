import mongoose from 'mongoose';

const tagSchema = new mongoose.Schema(
  {
    id: String,
    name: String,
    description: String,
    otomes: [{ id: String, average: Number }, { _id: false }]
  },
  {
    collection: 'tags',
    strictQuery: true
  }
);

export default mongoose.model('Tag', tagSchema);
