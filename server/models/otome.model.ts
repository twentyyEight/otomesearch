import mongoose from 'mongoose';

const otomeSchema = new mongoose.Schema(
  {
    id: String,
    title: String,
    alternative_titles: [{ language: String, title: String }, { _id: false }],
    description: String,
    image: String,
    original_language: String,
    rating: Number,
    votecount: Number,
    developers: [String],
    release_date: Number
  },
  {
    collection: 'otomes',
    strictQuery: true
  }
);

export default mongoose.model('Otome', otomeSchema);
