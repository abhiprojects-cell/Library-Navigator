import User from "../models/User.js";
import jwt from "jsonwebtoken";
import { sendEmail } from "../utils/mailer.js";

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const register = async (req, res) => {
  const { name, email, password, mobile, collegeId } = req.body;

  try {
    const emailRegex = /^adr\d{2}(cs|me|ec|ee|ce)\d{3}@cea\.ac\.in$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Email must follow the pattern adrYYdeptroll@cea.ac.in",
      });
    }

    let user = await User.findOne({ email });

    if (user) {
      if (user.isVerified) {
        return res.status(400).json({ message: "User already exists and is verified" });
      }
      
      // If user exists but not verified, check cooldown
      if (user.lastOtpSent && (Date.now() - user.lastOtpSent.getTime() < 60000)) {
        return res.status(429).json({ message: "Please wait 60 seconds before requesting another OTP" });
      }

      // Update existing unverified user
      const otp = generateOTP();
      user.name = name;
      user.password = password; // Will be hashed by pre-save middleware
      user.mobile = mobile;
      user.collegeId = collegeId;
      user.otp = otp;
      user.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
      user.lastOtpSent = new Date();
      await user.save();

      await sendEmail(
        email,
        "Library Navigator OTP",
        `Your OTP is ${otp}`,
        `<h2>Your OTP: ${otp}</h2><p>Valid for 10 minutes</p>`
      );

      return res.json({ message: "OTP sent to your college email", email });
    }

    const otp = generateOTP();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000);

    user = await User.create({
      name,
      email,
      password,
      mobile,
      collegeId,
      otp,
      otpExpires,
      lastOtpSent: new Date(),
    });

    await sendEmail(
      email,
      "Library Navigator OTP",
      `Your OTP is ${otp}`,
      `<h2>Your OTP: ${otp}</h2><p>Valid for 10 minutes</p>`
    );

    res.json({
      message: "OTP sent to your college email",
      email,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const resendOTP = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.isVerified) return res.status(400).json({ message: "Account already verified" });

    // 60 second cooldown check
    if (user.lastOtpSent && (Date.now() - user.lastOtpSent.getTime() < 60000)) {
      return res.status(429).json({ message: "Please wait 60 seconds before requesting another OTP" });
    }

    const otp = generateOTP();
    user.otp = otp;
    user.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
    user.lastOtpSent = new Date();
    await user.save();

    await sendEmail(
      email,
      "Library Navigator OTP (Resent)",
      `Your new OTP is ${otp}`,
      `<h2>Your New OTP: ${otp}</h2><p>Valid for 10 minutes</p>`
    );

    res.json({ message: "OTP resent successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const verifyOTP = async (req, res) => {
  const { email, otp } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.otp !== otp || user.otpExpires < Date.now()) {
      return res.status(400).json({
        message: "Invalid or expired OTP",
      });
    }

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;

    await user.save();

    res.json({
      message: "Account verified",
      token: generateToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    if (!user.isVerified)
      return res.status(401).json({
        message: "Please verify OTP first",
      });

    const match = await user.matchPassword(password);

    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    res.json({
      token: generateToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ message: "User not found" });

    if (!user.isVerified) return res.status(400).json({ message: "Account is not verified" });

    // Cooldown check for forgot password OTP as well
    if (user.lastOtpSent && (Date.now() - user.lastOtpSent.getTime() < 60000)) {
        return res.status(429).json({ message: "Please wait 60 seconds before requesting another OTP" });
    }

    const otp = generateOTP();
    user.otp = otp;
    user.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
    user.lastOtpSent = new Date();
    await user.save();

    await sendEmail(
      email,
      "Reset Password OTP",
      `Your OTP for password reset is ${otp}`,
      `<h2>Password Reset OTP: ${otp}</h2><p>Valid for 10 minutes</p>`
    );

    res.json({ message: "OTP sent to your email" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const resetPassword = async (req, res) => {
  const { email, otp, newPassword } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.otp !== otp || user.otpExpires < Date.now()) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    user.password = newPassword; // Will be hashed by pre-save middleware
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    res.json({ message: "Password updated successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
