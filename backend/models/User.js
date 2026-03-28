import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, 'Please use a valid email'],
        },
        otp: { type: String },
        otpExpire: { type: Date },
        isVerified: { type: Boolean, default: false },
        username: {
            type: String,
            trim: true,
            lowercase: true,
            sparse: true,
            unique: true,
            minlength: 1,
            maxlength: 30,
        },
        phone: { type: String, trim: true },
        passwordHash: { type: String },
        inviteCode: { type: String, trim: true },
    },
    { timestamps: true }
);

export default mongoose.model('User', userSchema);
