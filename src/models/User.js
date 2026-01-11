import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Username is required'],
        unique: true,
        trim: true,
        lowercase: true,
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
    },
    role: {
        type: String,
        enum: ['regulator', 'analyst', 'supervisor', 'admin'],
        default: 'analyst',
    },
    created_at: {
        type: Date,
        default: Date.now,
    },
    last_login: {
        type: Date,
    },
});

export default mongoose.models.User || mongoose.model('User', UserSchema);
