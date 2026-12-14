import mongoose from 'mongoose';

const releaseSchema = new mongoose.Schema(
  {
    id: String,
    otome_id: String,
    title: String,
    lang: String,
    language: String,
    type: String,
    official: Boolean,
    patch: Boolean,
    voiced: Number,
    minage: Number,
    release_date: Number,
    publisher: String,
    notes: String,
    platforms: [String],
    seiyuu: [{ _id: false, name: String, note: String }]
  },
  {
    collection: 'releases',
    strictQuery: true
  }
);

export default mongoose.model('Release', releaseSchema);
