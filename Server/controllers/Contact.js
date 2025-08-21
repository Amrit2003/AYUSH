const Contact = require("../models/Contact");

exports.postContact = async (req, res) => {
  const { name, email, message } = req.body;
  console.log(req.body);
  try {
    const newContact = new  Contact({ name, email, message });
    await newContact.save();
    res.status(200).json({ message: "Message submitted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to submit message" });
  }
};