import mongoose from 'mongoose';

const relationSchema = new mongoose.Schema(
  {
    id: String,
    relations: {
      type: [{ id: String, relation: String, official: Boolean }, { _id: false }],
      default: undefined
    }
  },
  {
    collection: 'relations',
    strictQuery: true
  }
);

export default mongoose.model('Relation', relationSchema);
