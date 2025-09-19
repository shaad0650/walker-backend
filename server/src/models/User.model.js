import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    email: { type: String, unique: true, required: true, index: true },
    password: { type: String, required: true, minlength: 8 },
    role: {
      type: String,
      enum: ['wanderer', 'walker', 'admin'],
      default: 'wanderer',
    },
    name: String,
    phone: String,
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: undefined }, // [lng, lat]
    },
    kyc: {
      type: String,
      enum: ['pending', 'verified', 'rejected'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

userSchema.index({ location: '2dsphere' });

const User = mongoose.model('User', userSchema);
export default User;