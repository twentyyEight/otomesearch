import mongoose from 'mongoose';

const { Schema } = mongoose;

const characterSchema = new Schema(
  {
    name: String,

    description: String,

    image: String,

    gender: String,

    sex: String,

    traits: [Schema.Types.ObjectId],

    seiyuu: [{ name: String, note: String }, { _id: false }],

    otomes: [{
      id: Schema.Types.ObjectId,
      role: String,
      releases: [{ id: Schema.Types.ObjectId, role: String }, { _id: false }]
    },
    { _id: false }],
  },
  {
    collection: 'characters',
    strictQuery: true
  }
);

export default mongoose.model('Character', characterSchema);
