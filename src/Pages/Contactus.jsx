import { useState } from "react";
import axios from "axios";

const Contactus = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback("");
    console.log(formData);
    try {
      const response = await axios.post(
        "http://localhost:8000/contact/",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.status === 200) {
        setFeedback("Your message has been sent successfully!");
        setFormData({ name: "", email: "", message: "" }); // Clear form
      }
    } catch (error) {
      console.error(error);
      setFeedback("There was an error sending your message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-teal-100 to-green-200 min-h-screen py-16 px-8 flex flex-col items-center text-center">
      <h1 className="text-4xl font-semibold text-teal-800 mb-4">Contact Us</h1>
      <p className="max-w-xl text-lg text-gray-700 mb-8">
        Have any questions or need assistance? Reach out to us, and our support
        team will be happy to help you!
      </p>

      <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full">
        <form className="flex flex-col space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="border border-gray-300 p-3 rounded-md focus:outline-none focus:border-teal-500"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="border border-gray-300 p-3 rounded-md focus:outline-none focus:border-teal-500"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="border border-gray-300 p-3 rounded-md focus:outline-none focus:border-teal-500 h-32 resize-none"
            required
          />
          <button
            type="submit"
            className="bg-teal-600 text-white py-2 rounded-md hover:bg-teal-700 transition duration-300"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
        {feedback && <p className="text-lg mt-4 text-teal-800">{feedback}</p>}
      </div>

      <div className="mt-8 text-gray-600">
        <p>Email: support@ayushportal.gov.in</p>
        <p>Phone: +91 12345 67890</p>
        <p>Address: Ministry of AYUSH, New Delhi, India</p>
      </div>
    </div>
  );
};

export default Contactus;
