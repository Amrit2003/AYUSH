const express = require("express");
const router = express.Router();
const Form = require("../models/Form.js");
const xlsx = require("xlsx");
const User = require("../models/User.js");

// List of countries (you can expand this list as needed)
const countries = [
    "India",
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "Germany",
    "France",
    "Japan",
    "China",
    "Brazil",
    "Other",
];

exports.getForm = async (req, res) => {
    try {
        const userId = req.user.id;
        console.log("user", userId);
        console.log("getting form");
        const form = await Form.findOne({ user: userId });
        if (form) {
            // already filled
            return res.status(200).json({
                success: true,
                message: "Form already filled",
                filled: true,
            });
        }
        const formStructure = {
            title: "Startup Registration Form",
            fields: [
                { id: "name", type: "text", label: "Name" },
                { id: "startupName", type: "text", label: "Startup Name" },
                { id: "phoneNumber", type: "tel", label: "Phone Number" },
                {
                    id: "country",
                    type: "select",
                    label: "Country",
                    options: countries,
                },
                // { id: "address", type: "text", label: "Address" },
                {
                    id: "field",
                    type: "select",
                    label: "Field",
                    options: [
                        "Ayurveda",
                        "Siddha",
                        "Unani",
                        "Yoga",
                        "Homeopathy",
                    ],
                },
                {
                    id: "startupRegistrationNumber",
                    type: "text",
                    label: "Startup Registration Number",
                },
                {
                    id: "registrationDate",
                    type: "date",
                    label: "Registration Date",
                },
                {
                    id: "patentNumber",
                    type: "text",
                    label: "Patent Number",
                },
            ],
        };
        console.log("all good");
        res.status(200).json({ success: true, data: formStructure });
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({ success: false, message: error.message });
    }
};

exports.createForm = async (req, res) => {
    try {
        const form = await Form.create(req.body);
        res.status(200).json({ success: true, data: form });
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({ success: false, message: error.message });
    }
};

// exports.updateForm = async (req, res) => {
//     try {
//         const form = await Form.findByIdAndUpdate(req.params.id, req.body, {
//             new: true,
//             runValidators: true,
//         });
//         if (!form) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Form not found",
//             });
//         }
//         res.status(200).json({ success: true, data: form });
//     } catch (error) {
//         console.log(error.message);
//         return res.status(500).json({ success: false, message: error.message });
//     }
// };

// exports.deleteForm = async (req, res) => {
//     try {
//         const form = await Form.findByIdAndDelete(req.params.id);
//         if (!form) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Form not found",
//             });
//         }
//         res.status(200).json({ success: true, data: form });
//     } catch (error) {
//         console.log(error.message);
//         return res.status(500).json({ success: false, message: error.message });
//     }
// };

exports.submitForm = async (req, res) => {
    try {
        // const userId = req.user._id;
        // console.log(userId)
        console.log('submit form')
        console.log(req.user.id)
        const {formData} = req.body;
        const {
            name,
            startupName,
            phoneNumber,
            country,
            field,
            startupRegistrationNumber,
            registrationDate,
            patentNumber,
        } = formData;
        console.log(formData)
        
        if (!name || !startupName || !phoneNumber || !country || !field || !startupRegistrationNumber || !registrationDate || !patentNumber) {
            return res.status(400).json({
                success: false,
                message: `${!name ? "Name" : ""} ${!startupName ? "Startup Name" : ""} ${!phoneNumber ? "Phone Number" : ""} ${!country ? "Country" : ""} ${!field ? "Field" : ""} ${!startupRegistrationNumber ? "Startup Registration Number" : ""} ${!registrationDate ? "Registration Date" : ""} ${!patentNumber ? "Patent Number" : ""} are required`,
            });
        }
        const mapPatentExcel = {
            name: "",
            registrationDate: "",
            patentNumber: "",
        };
        const mapPersonalExcel = {
            name: "",
            startupName: "",
            phoneNumber: "",
            country: "",
            field: "",
            startupRegistrationNumber: "",
            registrationDate: "",
        };
        const patentData = xlsx.readFile("./dummy data/patent.xlsx");
        const personalData = xlsx.readFile("./dummy data/personal.xlsx");
        const eachPatentRowarray = xlsx.utils.sheet_to_json(
            patentData.Sheets[patentData.SheetNames[0]]
        );
        const eachPersonalRowarray = xlsx.utils.sheet_to_json(
            personalData.Sheets[personalData.SheetNames[0]]
        );
        console.log(eachPatentRowarray);
        console.log(eachPersonalRowarray);

        console.log("--- authenticating");

        // check via registration number
        console.log(startupRegistrationNumber)
        const patentRow = eachPatentRowarray.find(
            (row) => row.startupRegistrationNumber == startupRegistrationNumber
        );
        const personalRow = eachPersonalRowarray.find(
            (row) => row.startupRegistrationNumber == startupRegistrationNumber
        );
        console.log(patentRow)
        console.log(personalRow)
        console.log('lol')
        if (patentRow && personalRow) {
            console.log("--- found registration number");

            // checking fields with body data
            if (
                patentRow.name == name &&
                // patentRow.registrationDate == registrationDate &&
                patentRow.patentNumber == patentNumber &&
                personalRow.startupName.toLowerCase() ==
                    startupName.toLowerCase() &&
                personalRow.phoneNumber == phoneNumber &&
                personalRow.country.toLowerCase() == country.toLowerCase() &&
                personalRow.field.toLowerCase() == field.toLowerCase()
            ) {
                console.log("--- all fields matched");
                const createForm=await Form.create({user: req.user.id,name,startupName,phoneNumber,country,field,startupRegistrationNumber,registrationDate,patentNumber,approved:true})
                const user = await User.findOne({_id: req.user.id})
                if(user){
                    user.isVerified = true;
                    await user.save();
                }
                res.status(200).json({
                    success: true,
                    message: "Registration successful",
                    isVerified: true,
                    // data: newForm,
                });
            } else {
                console.log("--- fields not matched");
                res.status(400).json({
                    success: false,
                    message: "Wrong details",
                    isVerified: false,
                });
            }
        } else {
            console.log("--- registration number not found");
            res.status(200).json({
                success: false,
                message: "Registration number not found",
                isVerified: false,
            });
        }

        // const newForm = new Form(formData);
        // await newForm.save();
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({
            success: false,
            message: "Error submitting form",
            error: error.message,
            isVerified: user.isVerified,
        });
    }
};
