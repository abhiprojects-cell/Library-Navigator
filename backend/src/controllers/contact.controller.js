import ContactMessage from "../models/ContactMessage.js";

/**
 * 📩 User sends contact message
 */
export const sendContactMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    await ContactMessage.create({
      name,
      email,
      message,
    });

    res.status(201).json({
      message: "Message sent successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * 🧑‍💼 Admin: get all contact messages
 */
export const getAllContactMessages = async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
