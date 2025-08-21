const Form = require("../models/Form.js");
const Invest = require("../models/Invest.js");
exports.getDetail = async (req, res) => {
    try {
        const userId = req.user.id;
        console.log("userId", userId);
        const detail = await Form.findOne({ user: userId });
        console.log("detail", detail);
        console.log("startupname", detail.startupName);
        console.log("phone", detail.phoneNumber);
        console.log("country", detail.country);
        console.log("field", detail.field);
        console.log(
            "startupRegistrationNumber",
            detail.startupRegistrationNumber
        );
        const alreadySubmitted = await Invest.findOne({ user: userId });

        res.status(200).json({
            success: true,
            detail: {
                startupName: detail.startupName,
                phoneNumber: detail.phoneNumber,
                country: detail.country,
                field: detail.field,
                startupRegistrationNumber: detail.startupRegistrationNumber,
                alreadySubmitted: alreadySubmitted ? true : false,
            },
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.submitInvest = async (req, res) => {
    try {
        console.log("submitInvest called");
        const userId = req.user.id;
        const {
            startupName,
            country,
            phoneNumber,
            field,
            startupRegistrationNumber,
            currentRevenue,
            profitRate,
            foundedYear,
            teamSize,
            equityPercentage,
            askAmount,
            videoLink,
        } = req.body.formData;
        const alreadySubmitted = await Invest.findOne({ user: userId });
        // if (alreadySubmitted) {
        //     return res.status(400).json({
        //         success: false,
        //         message: "You have already submitted your investment form",
        //     });
        // }
        let equityRemaining = alreadySubmitted ? alreadySubmitted.equityRemaining : 100;
        if (equityPercentage > equityRemaining) {
            console.log("equityPercentage", equityPercentage);
            return res.status(400).json({
                success: false,
                message: "Not enough equity remaining for this investment",
            });
        }
        equityRemaining = equityRemaining - equityPercentage;
        // Check if all required fields are present
        console.log("startupName", startupName);
        console.log("country", country);
        console.log("phoneNumber", phoneNumber);
        console.log("field", field);
        console.log("startupRegistrationNumber", startupRegistrationNumber);
        console.log("currentRevenue", currentRevenue);
        console.log("profitRate", profitRate);
        console.log("foundedYear", foundedYear);
        console.log("teamSize", teamSize);
        console.log("equityPercentage", equityPercentage);
        console.log("askAmount", askAmount);
        console.log("video link ", videoLink);
        if (
            !startupName ||
            !country ||
            !phoneNumber ||
            !field ||
            !startupRegistrationNumber ||
            !currentRevenue ||
            !profitRate ||
            !foundedYear ||
            !teamSize ||
            !equityPercentage ||
            !askAmount ||
            !videoLink
        ) {
            console.log("All fields are required");
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }
        // // Create new investment entry
        const invest = await Invest.create({
            user: userId,
            startupName,
            currentRevenue,
            country,
            phoneNumber,
            field,
            startupRegistrationNumber,
            profitRate,
            foundedYear,
            teamSize,
            equityPercentage,
            askAmount,
            equityRemaining,
            videoLink,
        });

        res.status(200).json({
            success: true,
            message: "Investment submitted successfully",
            data: invest,
        });
    } catch (error) {
        console.error("Error in submitInvest:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

exports.getStartups = async (req, res) => {
    try {
        console.log("getStartups called");
        let startups = await Invest.find();

        res.status(200).json({ startups, success: true });
    } catch (error) {
        console.error("Error in getStartups:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

exports.getStartupById = async (req, res) => {
    try {
        const { startupId } = req.body;
        const startup = await Invest.findById(startupId);
        res.status(200).json({ startup, success: true });
    } catch (error) {
        console.error("Error in getStartupById:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

exports.doInvest = async (req, res) => {
    try {
        const userId = req.user.id;
        const { startupId, amount } = req.body;
        const startup = await Invest.findById(startupId);
        if (!startup) {
            return res.status(404).json({ success: false, message: "Startup not found" });
        }
        if (startup.investor) {
            return res.status(400).json({ success: false, message: "Startup already has an investor" });
        }
        if (amount > startup.askAmount) {
            return res.status(400).json({ success: false, message: "Amount is greater than the ask amount" });
        }
        const invest = await Invest.updateOne(
            { _id: startupId },
            { $set: { investor: userId, freeToInvest: false } }
        );
        res.status(200).json({ invest, success: true });
    } catch (error) {
        console.error("Error in doInvest:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};
exports.getInvestedStartups = async (req, res) => {
    try {
        const userId = req.user.id;

        const startups = await Invest.find({ investor: req.user.id });
        res.status(200).json({ startups, success: true });
    } catch (error) {
        console.error("Error in getInvestedStartups:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}
