import User from "../models/User.js";
import jwt from "jsonwebtoken";
import { sendEmail } from "../utils/mailer.js";
import crypto from "crypto";

const generateToken = (id) =>
  jwt.sign({ id }, "SECRET123", { expiresIn: "7d" });

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const register = async (req, res) => {
  const { name, email, password, mobile, collegeId } = req.body;

  try {
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "User exists" });

    const otp = generateOTP();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 mins

    const user = await User.create({ 
      name, 
      email, 
      password, 
      mobile, 
      collegeId,
      otp,
      otpExpires
    });

    console.log(`\n************************************************`);
    console.log(`� [DEV] OTP for ${email}: ${otp}`);
    console.log(`************************************************\n`);

    let emailSent = false;
    try {
      await sendEmail(
        email, 
        "Verify your account", 
        `Your OTP is: ${otp}`,
        `<b>Your OTP is: ${otp}</b>`
      );
      emailSent = true;
      console.log("✅ OTP sent successfully");
    } catch (mailError) {
      console.error("❌ Mailer failed but registration continued:", mailError.message);
    }

    res.json({
      message: emailSent 
        ? "Registration successful. Please verify OTP sent to your email."
        : "Registration successful. [!] Email failed to send, but you can find the OTP in the server console.",
      email: user.email,
      devOtp: process.env.NODE_ENV === 'development' ? otp : undefined // Optional
    });
  } catch (err) {
    console.error("❌ Registration error:", err);
    res.status(500).json({ message: err.message });
  }
};

export const verifyOTP = async (req, res) => {
  const { email, otp } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    console.log("🔑 OTP Verification attempt for:", email);
    if (user.otp !== otp || user.otpExpires < Date.now()) {
      console.log("❌ Invalid or expired OTP");
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    console.log("✅ User verified successfully");
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      mobile: user.mobile,
      collegeId: user.collegeId,
      token: generateToken(user._id),
      message: "Account verified successfully",
    });
  } catch (err) {
    console.error("❌ OTP Verification error:", err);
    res.status(500).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    console.log("👤 Login attempt for:", email);
    if (user && (await user.matchPassword(password))) {
      if (!user.isVerified) {
        console.log("⚠️ User not verified");
        return res.status(401).json({ message: "Please verify your account first" });
      }

      console.log("✅ Login successful");
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        collegeId: user.collegeId,
        token: generateToken(user._id),
      });
    } else {
      console.log("❌ Invalid credentials");
      res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (err) {
    console.error("❌ Login error:", err);
    res.status(500).json({ message: err.message });
  }
};

export const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const otp = generateOTP();
    user.otp = otp;
    user.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    console.log(`\n************************************************`);
    console.log(`🔥 [DEV] Password Reset OTP for ${email}: ${otp}`);
    console.log(`************************************************\n`);

    let emailSent = false;
    try {
      await sendEmail(
        email, 
        "Password Reset OTP", 
        `Your OTP for password reset is: ${otp}`,
        `<b>Your OTP for password reset is: ${otp}</b>`
      );
      emailSent = true;
    } catch (mailError) {
      console.error("❌ Mailer failed but process continued:", mailError.message);
    }

    res.json({ 
      message: emailSent 
        ? "Password reset OTP sent to email"
        : "Password reset OTP generated. [!] Email failed, check server console for OTP."
    });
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

    user.password = newPassword;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    res.json({ message: "Password reset successful" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
