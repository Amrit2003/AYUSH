const mongoose = require("mongoose");

const countries = [
    "India", "United States", "United Kingdom", "Canada", "Australia",
    "Germany", "France", "Japan", "China", "Brazil", "Other"
];

const formSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        // required: true,
    },
    name: { type: String, required: true },
    startupName: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    country: { 
        type: String, 
        required: true,
        enum: countries
    },
    // address: { type: String, required: true },
    field: { 
        type: String, 
        required: true,
        enum: ['Ayurveda', 'Siddha', 'Unani', 'Yoga', 'Homeopathy']
    },
    startupRegistrationNumber: { type: String, required: true },
    registrationDate: { type: Date, required: true },
    date: { type: Date, default: Date.now },
    approved: { type: Boolean, default: false }
});

module.exports = mongoose.model("Form", formSchema);
