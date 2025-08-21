import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getStartups } from '../services/operations/investAPI';

const StartupDashboard = () => {
  const [startups, setStartups] = useState([]);
  const [selectedStartup, setSelectedStartup] = useState(null);
  const { token } = useSelector((state) => state.auth);
  const userId = useSelector((state) => state.profile.user?._id);
  const dispatch = useDispatch();

  const getStartupList = async () => {
    const allStartups = await dispatch(getStartups());
    const userStartups = allStartups.filter(startup => startup.user === userId);
    setStartups(userStartups);
  };

  useEffect(() => {
    getStartupList();
  }, [dispatch, token, userId]);

  const openStartupDialog = (startup) => {
    setSelectedStartup(startup);
  };

  const closeStartupDialog = () => {
    setSelectedStartup(null);
  };

  const getStartupStatus = (startup) => {
    return startup.investor ? "Closed" : "Open for Investor";
  };

  return (
    <div className="container mx-auto px-4 py-8 bg-blue-400 mt-4">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-900">
        Your Startups
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {startups.map((startup) => (
          <div
            key={startup._id}
            className="uppercase bg-gray-800 rounded-lg shadow-lg p-6 cursor-pointer transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-xl border border-indigo-700"
            onClick={() => openStartupDialog(startup)}
          >
            <h2 className="text-2xl font-bold mb-4 text-indigo-300 border-b pb-2">
              {startup.startupName}
            </h2>
            <div className="space-y-3">
              <p className="text-gray-300 flex justify-between items-center">
                <span className="font-medium text-indigo-400">Field:</span>
                <span className="bg-indigo-900 text-indigo-200 px-2 py-1 rounded-full text-sm">{startup.field}</span>
              </p>
              <p className="text-gray-300 flex justify-between items-center">
                <span className="font-medium text-green-400">Revenue:</span>
                <span className="font-semibold">₹{startup.currentRevenue?.toLocaleString()}/year</span>
              </p>
              <p className="text-gray-300 flex justify-between items-center">
                <span className="font-medium text-purple-400">Equity:</span>
                <span className="font-semibold">{startup.equityPercentage}%</span>
              </p>
              <p className="text-gray-300 flex justify-between items-center">
                <span className="font-medium text-red-400">Amount:</span>
                <span className="font-semibold">₹{startup.askAmount?.toLocaleString()}</span>
              </p>
              <p className={`text-center font-semibold ${startup.investor ? 'text-red-400' : 'text-green-400'}`}>
                {getStartupStatus(startup)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {selectedStartup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-8 max-w-2xl w-full shadow-2xl">
            <h2 className="uppercase text-center text-3xl font-bold mb-6 text-indigo-300 border-b pb-4">
              {selectedStartup.startupName}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-4">
                <p className="text-gray-300 flex items-center">
                  <span className="font-medium text-indigo-400 w-1/2">Field:</span>
                  <span className="bg-indigo-900 text-indigo-200 px-3 py-1 rounded-full text-sm">{selectedStartup.field}</span>
                </p>
                <p className="text-gray-300 flex items-center">
                  <span className="font-medium text-green-400 w-1/2">Revenue:</span>
                  <span className="font-semibold">₹{selectedStartup.currentRevenue?.toLocaleString()}/year</span>
                </p>
                <p className="text-gray-300 flex items-center">
                  <span className="font-medium text-purple-400 w-1/2">Profit Rate:</span>
                  <span className="font-semibold">{selectedStartup.profitRate}%</span>
                </p>
                <p className="text-gray-300 flex items-center">
                  <span className="font-medium text-indigo-400 w-1/2">Country:</span>
                  <span className="font-semibold">{selectedStartup.country}</span>
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-gray-300 flex items-center">
                  <span className="font-medium text-red-400 w-1/2">Registration Date:</span>
                  <span className="font-semibold">{selectedStartup.startupRegistrationNumber}</span>
                </p>
                <p className="text-gray-300 flex items-center">
                  <span className="font-medium text-yellow-400 w-1/2">Team Size:</span>
                  <span className="font-semibold">{selectedStartup.teamSize}</span>
                </p>
                <p className="text-gray-300 flex items-center">
                  <span className="font-medium text-pink-400 w-1/2">Equity:</span>
                  <span className="font-semibold">{selectedStartup.equityPercentage}%</span>
                </p>
                <p className="text-gray-300 flex items-center">
                  <span className="font-medium text-orange-400 w-1/2">Amount:</span>
                  <span className="font-semibold">₹{selectedStartup.askAmount?.toLocaleString()}</span>
                </p>
              </div>
            </div>
            <div className="flex justify-end space-x-4 mt-8">
              <button
                className="bg-gray-700 text-gray-200 px-6 py-2 rounded-full hover:bg-gray-600 transition duration-300 ease-in-out transform hover:scale-105"
                onClick={closeStartupDialog}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StartupDashboard;