import mongoose from 'mongoose';

const { Schema } = mongoose;

const tagSchema = new Schema(
  {
    name: String,
    description: String,
    otomes: [{ id: Schema.Types.ObjectId }, { _id: false }]
  },
  {
    collection: 'tags',
    strictQuery: true
  }
);

export default mongoose.model('Tag', tagSchema);
