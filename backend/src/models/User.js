import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      unique: true,
      required: true,
      lowercase: true,
      match: [
        /^adr\d{2}(cs|me|ec|ee|ce)\d{3}@cea\.ac\.in$/,
        "Use valid college email format",
      ],
    },

    password: {
      type: String,
      required: true,
    },

    mobile: String,

    collegeId: String,

    otp: String,

    otpExpires: Date,
    lastOtpSent: Date,

    isVerified: {
      type: Boolean,
      default: false,
    },

    role: {
      type: String,
      default: "USER",
    },
  },
  { timestamps: true },
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.matchPassword = async function (entered) {
  return await bcrypt.compare(entered, this.password);
};

export default mongoose.model("User", userSchema);
