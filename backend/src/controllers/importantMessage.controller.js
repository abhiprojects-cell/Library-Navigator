import ImportantMessage from "../models/ImportantMessages.js";

/**
 * 👤 USER: Get important message
 */
export const getImportantMessage = async (req, res) => {
  try {
    const message = await ImportantMessage.findOne().sort({ createdAt: -1 });
    res.json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * 🧑‍💼 ADMIN: Add / Replace important message
 */
export const addImportantMessage = async (req, res) => {
  try {
    const { title, message } = req.body;

    if (!title || !message) {
      return res
        .status(400)
        .json({ message: "Title and message are required" });
    }

    // delete old message
    await ImportantMessage.deleteMany({});

    // add new message
    const newMessage = await ImportantMessage.create({ title, message });

    res.status(201).json({
      message: "Important message added",
      data: newMessage,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * 🧑‍💼 ADMIN: Delete important message
 */
export const deleteImportantMessage = async (req, res) => {
  try {
    await ImportantMessage.deleteMany({});
    res.json({ message: "Important message deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
