import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { getDetail, submitInvestmentForm } from "../services/operations/investAPI";
import { useNavigate } from "react-router-dom";
import { FaUpload } from "react-icons/fa";
import axios from "axios";
function InvestRegister() {
    const { token } = useSelector((state) => state.auth);
    const [Formdata, setFormdata] = useState({
        startupName: "",
        country: "",
        phoneNumber: "",
        field: "",
        startupRegistrationNumber: "",
        currentRevenue: "",
        profitRate: "",
        // industry: "",
        foundedYear: "",
        teamSize: "",
        equityPercentage: "",
        askAmount: "",
    });
    const [videoTitle, setVideoTitle] = useState("abc");
    const [description, setDescription] = useState("abc");
    const [videoFile, setVideoFile] = useState(null);
    const [videoPreview, setVideoPreview] = useState(null);
    const [error, setError] = useState("");
    const dispatch = useDispatch();
    const getEmDetails = async () => {
        const res = await dispatch(getDetail(token));
        console.log("res", res.detail);
        setFormdata({
            ...Formdata,
            ...res.detail,
        });
    }
    useEffect(() => {
        getEmDetails();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormdata((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };
    const navigate = useNavigate();

    const handleSubmit = async (videoLink) => {
        // e.preventDefault();
        //Handle video submission here
        // handleVideoSubmit();
        const formData = { ...Formdata, videoLink };

        // Handle form submission here
        const res = await dispatch(submitInvestmentForm(formData, token, navigate));
        console.log(Formdata);

        // !To be changed
        return true;
        // dispatch(submitInvestmentForm(Formdata, token));

    };
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        const allowedTypes = ["video/mp4", "video/webm", "video/ogg"];

        if (file && allowedTypes.includes(file.type)) {
            setVideoFile(file);
            setVideoPreview(URL.createObjectURL(file));
            setError("");
        } else {
            setError("Please upload a valid video file (MP4, AVI, MOV, MKV)");
            setVideoFile(null);
            setVideoPreview(null);
        }
    };

    const handleVideoSubmit = async (e) => {
        e.preventDefault();

        if (videoFile) {
            const validVideoTypes = ["video/mp4", "video/webm", "video/ogg"];

            if (!validVideoTypes.includes(videoFile.type)) {
                alert("Please upload a valid video file (MP4, WebM, OGG).");
                return;
            }

            // console.log("Video Title:", videoTitle);
            // console.log("Description:", description);
            // console.log("Selected File:", videoFile);

            const owner = "65127c7f7f73b4a8c12d9a01";
            const Formdata = new FormData();
            Formdata.append("videoFile", videoFile);
            Formdata.append("title", videoTitle);
            Formdata.append("description", description);
            Formdata.append("owner", owner)

            for (const [key, value] of Formdata.entries()) {
                console.log(key, value);
            }

            try {

                const response = await axios.post("http://localhost:8000/video/upload", Formdata, {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                });


                console.log(response);
                if (response.status === 200) {
                    const videoLink = response?.data?.video?.videoURL;
                    console.log("video link is ", videoLink);

                    const formResponse = handleSubmit(videoLink);
                    if (formResponse) {
                        toast.success(response.data.message);
                        setVideoTitle("");
                        setDescription("");
                        setVideoFile(null);
                    }
                }
            } catch (error) {
                console.error("Error uploading video:", error);
                alert(
                    "Error uploading video: " +
                    (error.response?.data?.error || error.message)
                );
            }
        } else {
            alert("Please select a video file to upload.");
        }
    };

    const renderField = (name, label, type = "text", disabled = false) => {
        const baseInputClass =
            "shadow-md appearance-none border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline transition duration-300 ease-in-out hover:border-blue-500";

        return (
            <div className="mb-6">
                <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor={name}
                >
                    {label}
                </label>
                <input
                    className={baseInputClass}
                    id={name}
                    name={name}
                    type={type}
                    value={Formdata[name]}
                    onChange={handleInputChange}
                    disabled={disabled}
                    required
                />
            </div>
        );
    };

    return (
        <div className="container mx-auto mt-6 px-4">
            <h1 className="text-3xl font-bold text-[#000080] mb-6 text-center">
                Investment Registration
            </h1>
            <div className="max-w-2xl mx-auto">
                <form
                    onSubmit={handleVideoSubmit}
                    className="bg-white shadow-lg rounded-lg px-8 pt-6 pb-8 mb-4 border-r-4 border-b-4 border-blue-900"
                >
                    {renderField("startupName", "Startup Name", "text", true)}
                    {renderField("currentRevenue", "Current Revenue (in INR)", "number", false)}
                    {renderField("country", "Country", "text", true)}
                    {renderField("phoneNumber", "Phone Number", "number", true)}
                    {renderField("field", "Field", "text", true)}
                    {renderField("startupRegistrationNumber", "Startup Registration Number", "text", true)}
                    {renderField("profitRate", "Profit Rate (%)", "number", false)}
                    {/* {renderField("industry", "Industry", "text", false)} */}
                    {renderField("foundedYear", "Founded Year", "number", false)}
                    {renderField("teamSize", "Team Size", "number", false)}
                    {renderField("equityPercentage", "Equity Percentage (%)", "number", false)}
                    {renderField("askAmount", "Ask Amount (₹)", "number", false)}
                    <div className="min-h-screen flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8 bg-gray-100">
                        <div className="max-w-md w-full bg-white p-8 rounded-lg border border-gray-300 shadow-lg">
                            <div className="text-center">
                                <h2 className="text-2xl font-semibold text-gray-800">
                                    Upload Your Video
                                </h2>
                                <p className="mt-1 text-sm text-gray-600">
                                    Submit a video relevant to your AYUSH startup.
                                </p>
                            </div>

                            <form className="mt-6 space-y-6" onSubmit={handleSubmit}>

                                <div className="space-y-4">
                                    <div>
                                        <label
                                            htmlFor="videoFile"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Upload Video
                                        </label>
                                        <div className="mt-2 flex items-center justify-center w-full">
                                            <label
                                                htmlFor="videoFile"
                                                className="cursor-pointer flex flex-col items-center justify-center w-full h-32 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg hover:bg-gray-100"
                                            >
                                                <FaUpload className="h-10 w-10 text-gray-400" />
                                                <p className="mt-2 text-sm text-gray-500">
                                                    Click to upload or drag & drop
                                                </p>
                                                <p className="text-xs text-gray-400">
                                                    MP4, AVI, MOV, MKV, max 100MB
                                                </p>
                                                <input
                                                    id="videoFile"
                                                    name="videoFile"
                                                    type="file"
                                                    accept="video/*"
                                                    className="hidden"
                                                    onChange={handleFileChange}
                                                />
                                            </label>
                                        </div>

                                        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                                    </div>

                                    {/* Video Preview */}
                                    {videoPreview && (
                                        <div className="mt-4">
                                            <label className="block text-sm font-medium text-gray-700">
                                                Video Preview
                                            </label>
                                            <video
                                                controls
                                                src={videoPreview}
                                                className="mt-2 w-full rounded-md border border-gray-300"
                                            ></video>
                                        </div>
                                    )}
                                </div>


                                {/* <div className="pt-4">
                                    <button
                                        type="submit"
                                        
                                        className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
                                    >
                                        <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                                            <FaUpload className="h-5 w-5 text-blue-300 group-hover:text-white" />
                                        </span>
                                        Upload Video
                                    </button>
                                </div> */}
                            </form>
                        </div>
                    </div>
                    <div className="flex items-center justify-between">
                        <button
                            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg focus:outline-none focus:shadow-outline transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-110"
                            type="submit"
                            disabled={!videoFile}
                        >
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default InvestRegister;