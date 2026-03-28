import nodemailer from 'nodemailer';

function trimEnv(value) {
    return typeof value === 'string' ? value.trim() : value;
}

function logGmailCredentialHint() {
    console.error(`
[Gmail SMTP] 535 BadCredentials — Google rejected the username/password.

Fix (not a code bug):
  • Use a 16-character App Password: https://myaccount.google.com/apppasswords
    (Account → Security → 2-Step Verification must be ON → App passwords)
  • Put that value in PASSWORD — not your normal Gmail password.
  • EMAIL must be the full address (e.g. you@gmail.com), same account as the app password.
  • Copy/paste the app password with no spaces; check .env for accidental quotes or trailing spaces.
  • Workspace / school accounts: admin may block SMTP; use App Password or another provider.

Dev shortcut: set EMAIL_DISABLED=true in .env to log OTP in this console instead of sending mail.
`);
}

function createTransporter() {
    const EMAIL_HOST = trimEnv(process.env.EMAIL_HOST);
    const EMAIL_PORT = trimEnv(process.env.EMAIL_PORT);
    const EMAIL = trimEnv(process.env.EMAIL);
    const PASSWORD = trimEnv(process.env.PASSWORD);

    if (EMAIL_HOST && EMAIL_PORT) {
        const port = Number(EMAIL_PORT);
        return nodemailer.createTransport({
            host: EMAIL_HOST,
            port,
            secure: port === 465,
            auth: EMAIL && PASSWORD ? { user: EMAIL, pass: PASSWORD } : undefined,
            ...(port === 587 ? { requireTLS: true } : {}),
        });
    }

    if (EMAIL && PASSWORD) {
        // App Passwords are shown as "xxxx xxxx xxxx xxxx" — Gmail SMTP expects 16 chars without spaces
        const pass = String(PASSWORD).replace(/\s/g, '');
        return nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 587,
            secure: false,
            requireTLS: true,
            auth: { user: EMAIL, pass },
        });
    }

    throw new Error('Email is not configured. Set EMAIL + PASSWORD or EMAIL_HOST + EMAIL_PORT + auth.');
}

/**
 * @param {string} to
 * @param {string} otp - plain 6-digit code (only used in email body, never logged)
 */
export default async function sendEmail(to, otp) {
    if (process.env.EMAIL_DISABLED === 'true' || process.env.SKIP_EMAIL === 'true') {
        console.warn(`[email disabled] OTP for ${to}: ${otp}`);
        return;
    }

    const from = trimEnv(process.env.EMAIL_FROM) || trimEnv(process.env.EMAIL);
    if (!from) {
        throw new Error('EMAIL_FROM or EMAIL must be set');
    }

    const transporter = createTransporter();

    const text = `Your verification code is: ${otp}. It will expire in 5 minutes.`;
    const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: system-ui, -apple-system, Segoe UI, sans-serif; line-height: 1.6; color: #111;">
  <p>Your verification code is:</p>
  <p style="font-size: 24px; font-weight: 700; letter-spacing: 0.2em; margin: 16px 0;">${otp}</p>
  <p style="color: #555; font-size: 14px;">This code will expire in 5 minutes. If you did not request this, you can ignore this email.</p>
</body>
</html>`.trim();

    try {
        await transporter.sendMail({
            from: `"${process.env.EMAIL_FROM_NAME || 'Verification'}" <${from}>`,
            to,
            subject: 'Your Verification Code',
            text,
            html,
        });
    } catch (err) {
        const code = err.responseCode ?? err.code;
        if (code === 535 || String(err.message || '').includes('BadCredentials')) {
            logGmailCredentialHint();
        }
        const detail = [err.message, err.response, err.responseCode && `code=${err.responseCode}`]
            .filter(Boolean)
            .join(' | ');
        const wrapped = new Error(detail || 'SMTP send failed');
        wrapped.cause = err;
        throw wrapped;
    }
}
