import mongoose from 'mongoose';

const { Schema } = mongoose;

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    image: String,

    description: String,

    otomeList: {
      type: [{ type: Schema.Types.ObjectId, ref: 'Otome' }],
      default: []
    },

    characterList: { 
      type: [{ type: Schema.Types.ObjectId, ref: 'Character' }],
      default: []
    }
  },
  {
    collection: 'users'
  }
);

export default mongoose.model('User', userSchema);