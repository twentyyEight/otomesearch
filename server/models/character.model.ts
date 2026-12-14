import mongoose from 'mongoose';

const characterSchema = new mongoose.Schema(
  {
    id: String,
    name: String,
    description: String,
    image: String,
    gender: String,
    sex: String,
    traits: [String],
    seiyuu: [{ name: String, note: String }, { _id: false }],
    otomes: [{ id: String, releases: [{ id: String, role: String }, { _id: false }] }, { _id: false }],
  },
  {
    collection: 'characters',
    strictQuery: true
  }
);

export default mongoose.model('Character', characterSchema);
