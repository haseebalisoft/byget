import bcrypt from 'bcryptjs';
import { validationResult } from 'express-validator';
import User from '../models/User.js';
import sendEmail from '../utils/sendEmail.js';
import AppError from '../utils/AppError.js';

const OTP_EXPIRE_MS = 5 * 60 * 1000;
const SALT_ROUNDS = 10;

const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

function normalizeEmail(email) {
    return String(email || '')
        .trim()
        .toLowerCase();
}

async function saveOtpAndSend(user, email, plainOtp) {
    const hashedOtp = await bcrypt.hash(plainOtp, SALT_ROUNDS);
    const otpExpire = new Date(Date.now() + OTP_EXPIRE_MS);
    user.otp = hashedOtp;
    user.otpExpire = otpExpire;
    await user.save();

    try {
        await sendEmail(email, plainOtp);
    } catch (err) {
        console.error('sendEmail failed:', err.message);
        if (err.cause) console.error('cause:', err.cause?.message || err.cause);
        throw new AppError('Unable to send email. Please try again later.', 503);
    }
}

export const sendOtp = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ message: errors.array()[0].msg });
    }

    const email = normalizeEmail(req.body.email);
    const plainOtp = generateOTP();

    let user = await User.findOne({ email });
    if (!user) {
        user = await User.create({ email });
    }

    await saveOtpAndSend(user, email, plainOtp);
    res.json({ message: 'OTP sent successfully' });
};

export const verifyOtp = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ message: errors.array()[0].msg });
    }

    const email = normalizeEmail(req.body.email);
    const plainOtp = String(req.body.otp || '').trim();

    const user = await User.findOne({ email });
    if (!user || !user.otp || !user.otpExpire) {
        return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    if (user.otpExpire.getTime() < Date.now()) {
        return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    const match = await bcrypt.compare(plainOtp, user.otp);
    if (!match) {
        return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpire = undefined;
    await user.save();

    res.json({ message: 'Verified successfully' });
};

export const login = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ message: errors.array()[0].msg });
    }

    const email = normalizeEmail(req.body.email);
    const password = String(req.body.password || '');

    const user = await User.findOne({ email });
    if (!user || !user.passwordHash) {
        return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
        return res.status(401).json({ message: 'Invalid email or password.' });
    }

    res.json({ message: 'Login successful' });
};

export const register = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ message: errors.array()[0].msg });
    }

    const email = normalizeEmail(req.body.email);
    const usernameRaw = String(req.body.username || '').trim().toLowerCase();
    const phone = String(req.body.phone || '').trim();
    const password = String(req.body.password || '');
    const inviteCode = req.body.inviteCode ? String(req.body.inviteCode).trim() : '';

    const user = await User.findOne({ email });
    if (!user) {
        return res.status(403).json({ message: 'Email must be verified before registration.' });
    }
    if (!user.isVerified) {
        return res.status(403).json({ message: 'Email must be verified before registration.' });
    }
    if (user.passwordHash) {
        return res.status(400).json({ message: 'Account already registered.' });
    }

    const taken = await User.findOne({
        username: usernameRaw,
        _id: { $ne: user._id },
    });
    if (taken) {
        return res.status(400).json({ message: 'Username already taken.' });
    }

    user.username = usernameRaw;
    user.phone = phone;
    user.passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    user.inviteCode = inviteCode || undefined;
    await user.save();

    res.json({ message: 'Registration successful' });
};

/** Password reset: only for accounts that already have a password (registered users). */
export const forgotPassword = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ message: errors.array()[0].msg });
    }

    const email = normalizeEmail(req.body.email);
    const user = await User.findOne({ email });
    const msg = 'If an account exists for this email, a reset code has been sent.';

    if (!user?.passwordHash) {
        return res.json({ message: msg });
    }

    const plainOtp = generateOTP();
    await saveOtpAndSend(user, email, plainOtp);
    res.json({ message: msg });
};

export const resetPassword = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ message: errors.array()[0].msg });
    }

    const email = normalizeEmail(req.body.email);
    const plainOtp = String(req.body.otp || '').trim();
    const password = String(req.body.password || '');

    const user = await User.findOne({ email });
    if (!user?.passwordHash) {
        return res.status(400).json({ message: 'Invalid or expired code.' });
    }

    if (!user.otp || !user.otpExpire) {
        return res.status(400).json({ message: 'Invalid or expired code.' });
    }

    if (user.otpExpire.getTime() < Date.now()) {
        return res.status(400).json({ message: 'Invalid or expired code.' });
    }

    const match = await bcrypt.compare(plainOtp, user.otp);
    if (!match) {
        return res.status(400).json({ message: 'Invalid or expired code.' });
    }

    user.passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    user.otp = undefined;
    user.otpExpire = undefined;
    await user.save();

    res.json({ message: 'Password updated successfully.' });
};

export const resendOtp = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ message: errors.array()[0].msg });
    }

    const email = normalizeEmail(req.body.email);
    const user = await User.findOne({ email });

    if (!user) {
        return res.status(404).json({
            message: 'No pending verification for this email. Start from the email step.',
        });
    }

    const plainOtp = generateOTP();
    await saveOtpAndSend(user, email, plainOtp);
    res.json({ message: 'OTP resent' });
};
