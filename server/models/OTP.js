import mongoose from 'mongoose';

const otpSchema = new mongoose.Schema(
  {
    email:     { type: String, required: true, unique: true, lowercase: true },
    hashedOtp: { type: String, required: true },
    attempts:  { type: Number, default: 0 },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true }
);

// MongoDB TTL: auto-delete the document once expiresAt has passed
otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model('OTP', otpSchema);
