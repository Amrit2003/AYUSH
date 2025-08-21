import { useState, useEffect } from "react";
import { getStartups } from "../services/operations/investAPI";
import { useDispatch, useSelector } from "react-redux";
import { Invest } from "../services/operations/startUpFeatures";
import { useNavigate } from "react-router-dom";
// import { doInvest } from "../services/operations/investAPI";

const Startups = () => {
    const userId = useSelector((state) => state.profile.user)?._id || '';
    const role = useSelector((state) => state.profile.user)?.role || '';
    const [startups, setStartups] = useState([]);
    const [selectedStartup, setSelectedStartup] = useState(null);
    const { token } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [selectedField, setSelectedField] = useState('All');

    const getStartupList = async () => {
        const startups = await dispatch(getStartups());
        return startups;
    };

    useEffect(() => {
        const importStartups = async () => {
            const startups = await getStartupList();
            console.log("startups", startups);
            setStartups(startups);
        };

        importStartups();
    }, [dispatch, token]);

    const openStartupDialog = (startup) => {
        setSelectedStartup(startup);
    };

    const closeStartupDialog = () => {
        setSelectedStartup(null);
    };

    const handleInvest = async () => {
        const startupId = selectedStartup._id;
        const amount = selectedStartup.askAmount;
        const userDetails = {
            name: "ABC",
            email: "f@gmail.com"
        }
        Invest(token, amount, userDetails, startupId, navigate, dispatch);
        // const response = await dispatch(doInvest(startupId, amount, token));
        // console.log("invest", response);
    };

    const getStartupBackdropColor = (startup) => {
        // console.log('userId', userId);
        if (!startup.investor) {
            return "bg-white";
        } else if (startup.investor === userId) {
            return "bg-green-200";
        } else if (startup.investor && startup.investor !== userId) {
            return "bg-red-300";
        }
        return "bg-white";
    };

    const getStartupStatus = (startup) => {
        if (!startup.investor) {
            return "";
        } else if (startup.investor === userId) {
            return "Invested";
        } else if (startup.investor && startup.investor !== userId) {
            return "Not Available";
        }
        return "";
    };
    const [isMine, setIsMine] = useState(false);
    const handleToggleMine = () => {
        setIsMine(!isMine);
    }
    const uniqueFields = ['All', ...new Set(startups?.map(startup => startup.field))];

    const filteredStartups = selectedField === 'All'
        ? startups
        : startups.filter(startup => startup.field === selectedField);

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold mb-8 text-center text-blue-600">
                Startups
            </h1>
            <div className="flex justify-end gap-4 mb-6">
                <select
                    className="bg-white border border-gray-300 text-gray-700 py-2 px-4 rounded-full focus:outline-none focus:border-blue-500"
                    value={selectedField}
                    onChange={(e) => setSelectedField(e.target.value)}
                >
                    {uniqueFields.map(field => (
                        <option key={field} value={field}>{field}</option>
                    ))}
                </select>
                {role == 'StartUp' && (
                    <button className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600 transition duration-300 ease-in-out transform hover:scale-105" onClick={handleToggleMine}>
                        {isMine ? "All Startups" : "My Startup"}
                    </button>
                )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filteredStartups.map((startup) => ((role != 'StartUp' || !isMine || (role == 'StartUp' && isMine && startup.user == userId)) &&
                    <div
                        key={startup._id}
                        className={`uppercase rounded-lg shadow-lg p-6 cursor-pointer transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-xl border border-gray-200 ${getStartupBackdropColor(startup)}`}
                        onClick={() => openStartupDialog(startup)}
                    >
                        <h2 className="text-2xl font-bold mb-4 text-blue-700 border-b pb-2">
                            {startup.startupName}
                        </h2>
                        <div className="space-y-3">
                            <p className="text-gray-700 flex justify-between items-center">
                                <span className="font-medium text-blue-600">Field:</span>
                                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">{startup.field}</span>
                            </p>
                            <p className="text-gray-700 flex justify-between items-center">
                                <span className="font-medium text-green-600">Revenue:</span>
                                <span className="font-semibold">₹{startup.currentRevenue.toLocaleString()}/year</span>
                            </p>
                            <p className="text-gray-700 flex justify-between items-center">
                                <span className="font-medium text-purple-600">Equity:</span>
                                <span className="font-semibold">{startup.equityPercentage}%</span>
                            </p>
                            <p className="text-gray-700 flex justify-between items-center">
                                <span className="font-medium text-red-600">Amount:</span>
                                <span className="font-semibold">₹{startup.askAmount.toLocaleString()}</span>
                            </p>
                            {getStartupStatus(startup) && (
                                <p className={`text-center font-semibold ${!startup.investor ? 'text-black' : startup.investor === userId ? 'text-green-600' : 'text-red-600'}`}>
                                    {getStartupStatus(startup)}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {selectedStartup && !selectedStartup.investor && role === "Investor" && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className={`bg-white rounded-lg p-8 max-w-2xl w-full shadow-2xl `}>
                        <h2 className="uppercase text-center text-3xl font-bold mb-6 text-blue-600 border-b pb-4">
                            {selectedStartup.startupName}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div className="space-y-4">
                                <p className="text-gray-700 flex items-center">
                                    <span className="font-medium text-orange-600 w-1/2">Introduction Video:</span>
                                    <a href={selectedStartup.videoLink} target="_blank">
                                        <span className="bg-red-300 text-red-800 px-3 py-1 rounded-full text-sm">Click Here</span>
                                    </a>

                                </p>
                                <p className="text-gray-700 flex items-center">
                                    <span className="font-medium text-blue-600 w-1/2">Field:</span>
                                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">{selectedStartup.field}</span>
                                </p>
                                <p className="text-gray-700 flex items-center">
                                    <span className="font-medium text-green-600 w-1/2">Revenue:</span>
                                    <span className="font-semibold">₹{selectedStartup.currentRevenue.toLocaleString()}/year</span>
                                </p>
                                <p className="text-gray-700 flex items-center">
                                    <span className="font-medium text-purple-600 w-1/2">Profit Rate:</span>
                                    <span className="font-semibold">{selectedStartup.profitRate}%</span>
                                </p>
                                <p className="text-gray-700 flex items-center">
                                    <span className="font-medium text-indigo-600 w-1/2">Country:</span>
                                    <span className="font-semibold">{selectedStartup.country}</span>
                                </p>
                            </div>
                            <div className="space-y-4">
                                <p className="text-gray-700 flex items-center">
                                    <span className="font-medium text-red-600 w-1/2">Registration Date:</span>
                                    <span className="font-semibold">{selectedStartup.startupRegistrationNumber}</span>
                                </p>
                                <p className="text-gray-700 flex items-center">
                                    <span className="font-medium text-yellow-600 w-1/2">Team Size:</span>
                                    <span className="font-semibold">{selectedStartup.teamSize}</span>
                                </p>
                                <p className="text-gray-700 flex items-center">
                                    <span className="font-medium text-pink-600 w-1/2">Equity:</span>
                                    <span className="font-semibold">{selectedStartup.equityPercentage}%</span>
                                </p>
                                <p className="text-gray-700 flex items-center">
                                    <span className="font-medium text-orange-600 w-1/2">Amount:</span>
                                    <span className="font-semibold">₹{selectedStartup.askAmount.toLocaleString()}</span>
                                </p>
                            </div>
                        </div>
                        <div className="flex justify-end space-x-4 mt-8">
                            <button
                                className="bg-gray-200 text-gray-800 px-6 py-2 rounded-full hover:bg-gray-300 transition duration-300 ease-in-out transform hover:scale-105"
                                onClick={closeStartupDialog}
                            >
                                Close
                            </button>
                            <button
                                className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600 transition duration-300 ease-in-out transform hover:scale-105"
                                onClick={handleInvest}
                            >
                                Invest
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Startups;
