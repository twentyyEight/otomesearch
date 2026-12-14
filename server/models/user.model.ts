import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    image: String,
    description: String,
    otomeList: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Otome'
        }
      ],
      default: []
    },
    characterList: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Character'
        }
      ],
      default: []
    }
  },
  {
    collection: 'users'
  }
);

export default mongoose.model('User', userSchema);