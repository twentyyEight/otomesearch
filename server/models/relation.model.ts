import mongoose from 'mongoose';

const { Schema } = mongoose;

const relationSchema = new Schema(
  {
    otome_id: Schema.Types.ObjectId,
    relations: [{
      id: Schema.Types.ObjectId,
      relation: String,
      official: Boolean
    },
    { _id: false }],
  },
  {
    collection: 'relations',
    strictQuery: true
  }
);

export default mongoose.model('Relation', relationSchema);
