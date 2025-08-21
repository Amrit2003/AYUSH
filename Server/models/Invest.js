const mongoose = require("mongoose");

const investSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    startupName: { type: String, required: true },
    currentRevenue: { type: Number, required: true },
    country: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    field: { type: String, required: true },
    startupRegistrationNumber: { type: String, required: true },
    profitRate: { type: Number, required: true },
    // industry: { type: String, required: true },
    foundedYear: { type: Number, required: true },
    teamSize: { type: Number, required: true },
    equityPercentage: { type: Number, required: true },
    askAmount: { type: Number, required: true },
    investor: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    freeToInvest: { type: Boolean, default: true },
    equityRemaining: { type: Number, default: 100 },
    videoLink: { type: String, required: true }
});

module.exports = mongoose.model("Invest", investSchema);
