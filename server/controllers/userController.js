import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import User from '../models/User.js';
import OTP from '../models/OTP.js';
import Order from '../models/Order.js';

const transporter = process.env.SMTP_HOST
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })
  : null;

async function generateAndStoreOtp(email) {
  const otp = crypto.randomInt(100000, 1000000).toString();
  const hashedOtp = await bcrypt.hash(otp, 10);
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

  await OTP.findOneAndUpdate(
    { email },
    { hashedOtp, attempts: 0, expiresAt },
    { upsert: true, new: true }
  );

  return otp;
}

async function sendOtpEmail(email, otp) {
  if (!transporter) {
    console.log(`[DEV] OTP for ${email}: ${otp}`);
    return;
  }
  await transporter.sendMail({
    from: process.env.SMTP_FROM || 'ShopNova <noreply@shopnova.local>',
    to: email,
    subject: 'ShopNova – Email Verification OTP',
    html: `<p>Your OTP is <strong>${otp}</strong>. It expires in 5 minutes.</p>`,
  });
}

export async function register(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'name, email, and password are required' });
  }

  const existing = await User.findOne({ email: email.toLowerCase() });

  if (existing) {
    if (existing.isVerified) {
      return res.status(409).json({ error: 'Email already registered' });
    }
    // Unverified user: update details and resend OTP
    existing.name = name;
    existing.password = password;
    await existing.save();
    const otp = await generateAndStoreOtp(existing.email);
    await sendOtpEmail(existing.email, otp);
    return res.json({ message: 'OTP resent. Please verify your email.' });
  }

  const user = await User.create({ name, email, password });

  try {
    const otp = await generateAndStoreOtp(user.email);
    await sendOtpEmail(user.email, otp);
  } catch {
    await User.deleteOne({ _id: user._id });
    return res.status(500).json({ error: 'Failed to send verification email. Please try again.' });
  }

  res.status(201).json({ message: 'Registration successful. Please verify your email with the OTP sent.' });
}

export async function sendOtp(req, res) {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'email is required' });

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) return res.status(404).json({ error: 'User not found' });
  if (user.isVerified) return res.status(400).json({ error: 'Email already verified' });

  const otp = await generateAndStoreOtp(user.email);
  await sendOtpEmail(user.email, otp);
  res.json({ message: 'OTP sent to email' });
}

export async function verifyOtp(req, res) {
  const { email, otp } = req.body;
  if (!email || !otp) return res.status(400).json({ error: 'email and otp are required' });

  const normalizedEmail = email.toLowerCase();
  const otpRecord = await OTP.findOne({ email: normalizedEmail });

  if (!otpRecord) return res.status(400).json({ error: 'OTP not found or expired' });

  if (otpRecord.expiresAt < new Date()) {
    await OTP.deleteOne({ email: normalizedEmail });
    return res.status(400).json({ error: 'OTP expired. Please request a new one.' });
  }

  if (otpRecord.attempts >= 3) {
    return res.status(429).json({ error: 'Too many failed attempts. Please request a new OTP.' });
  }

  const valid = await bcrypt.compare(otp.toString(), otpRecord.hashedOtp);

  if (!valid) {
    const attemptsLeft = 2 - otpRecord.attempts;
    await OTP.updateOne({ email: normalizedEmail }, { $inc: { attempts: 1 } });
    const msg = attemptsLeft > 0
      ? `${attemptsLeft} attempt(s) remaining.`
      : 'No attempts remaining. Request a new OTP.';
    return res.status(400).json({ error: `Invalid OTP. ${msg}` });
  }

  await OTP.deleteOne({ email: normalizedEmail });
  const user = await User.findOneAndUpdate(
    { email: normalizedEmail },
    { isVerified: true },
    { new: true }
  );

  const token = jwt.sign(
    { userId: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.json({ message: 'Email verified successfully', token, user });
}

export async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'email and password are required' });

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  if (!user.isVerified) {
    return res.status(403).json({ error: 'Please verify your email before logging in' });
  }

  const valid = await user.comparePassword(password);
  if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign(
    { userId: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.json({ token, user });
}

export async function getUserOrders(req, res) {
  const emailRegex = new RegExp('^' + req.user.email + '$', 'i');
  const orders = await Order.find({ 'user.email': emailRegex }).sort({ created_at: -1 });
  res.json(orders);
}
