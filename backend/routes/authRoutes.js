import { Router } from 'express';
import { body } from 'express-validator';
import {
    sendOtp,
    verifyOtp,
    resendOtp,
    register,
    login,
    forgotPassword,
    resetPassword,
} from '../controllers/authController.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = Router();

const emailRule = body('email').trim().notEmpty().withMessage('Email is required').isEmail().withMessage('A valid email is required');

const verifyRules = [
    emailRule,
    body('otp')
        .trim()
        .matches(/^\d{6}$/)
        .withMessage('OTP must be exactly 6 digits'),
];

const loginRules = [
    emailRule,
    body('password').notEmpty().withMessage('Password is required'),
];

const resetPasswordRules = [
    emailRule,
    body('otp')
        .trim()
        .matches(/^\d{6}$/)
        .withMessage('OTP must be exactly 6 digits'),
    body('password')
        .isLength({ min: 6, max: 128 })
        .withMessage('Password must be at least 6 characters'),
];

const registerRules = [
    emailRule,
    body('username')
        .trim()
        .isLength({ min: 1, max: 30 })
        .withMessage('Username must be 1–30 characters')
        .matches(/^[\w.-]+$/)
        .withMessage('Username may only include letters, numbers, dots, underscores, and hyphens'),
    body('phone')
        .trim()
        .notEmpty()
        .withMessage('Phone is required')
        .isLength({ min: 8, max: 24 })
        .withMessage('Invalid phone number'),
    body('password')
        .isLength({ min: 6, max: 128 })
        .withMessage('Password must be at least 6 characters'),
    body('inviteCode').optional({ values: 'falsy' }).trim(),
];

router.post('/login', loginRules, asyncHandler(login));
router.post('/forgot-password', [emailRule], asyncHandler(forgotPassword));
router.post('/reset-password', resetPasswordRules, asyncHandler(resetPassword));
router.post('/send-otp', [emailRule], asyncHandler(sendOtp));
router.post('/verify-otp', verifyRules, asyncHandler(verifyOtp));
router.post('/resend-otp', [emailRule], asyncHandler(resendOtp));
router.post('/register', registerRules, asyncHandler(register));

export default router;
