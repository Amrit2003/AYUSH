import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getInvestedStartups } from '../services/operations/investAPI';

const InvestorDashboard = () => {
  const [investedStartups, setInvestedStartups] = useState([]);
  const [selectedStartup, setSelectedStartup] = useState(null);
  const { token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const getInvestedStartupsNow = async (token) => {
    const startups = await dispatch(getInvestedStartups(token));
    console.log("startups", startups);
    setInvestedStartups(startups || []);
    return startups;
  }

  useEffect(() => {
    getInvestedStartupsNow(token);
  }, [token, dispatch]);

  const openStartupDialog = (startup) => {
    setSelectedStartup(startup);
  };

  const closeStartupDialog = () => {
    setSelectedStartup(null);
  };

  const totalInvestment = investedStartups.reduce((total, startup) => total + (startup.askAmount || 0), 0);
  const totalEquity = investedStartups.reduce((total, startup) => total + (startup.equityPercentage || 0), 0);

  return (
    <div className="container mx-auto px-4 py-8 bg-blue-400 mt-4">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-900">
        Your Invested Startups
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {investedStartups.map((startup) => (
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
                <span className="font-semibold">₹{startup.currentRevenue?.toLocaleString() || 'N/A'}/year</span>
              </p>
              <p className="text-gray-300 flex justify-between items-center">
                <span className="font-medium text-purple-400">Equity:</span>
                <span className="font-semibold">{startup.equityPercentage || 'N/A'}%</span>
              </p>
              <p className="text-gray-300 flex justify-between items-center">
                <span className="font-medium text-red-400">Invested:</span>
                <span className="font-semibold">₹{startup.askAmount?.toLocaleString() || 'N/A'}</span>
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center bg-gray-800 rounded-lg p-6 mx-auto max-w-md space-y-4">
        <p className="text-2xl font-bold text-indigo-300">
          Total Investment: ₹{totalInvestment.toLocaleString()}
        </p>
        <p className="text-xl text-indigo-300">
          Total Equity: {totalEquity.toFixed(2)}% ({investedStartups.length} companies)
        </p>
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
                  <span className="font-semibold">₹{selectedStartup.currentRevenue?.toLocaleString() || 'N/A'}/year</span>
                </p>
                <p className="text-gray-300 flex items-center">
                  <span className="font-medium text-purple-400 w-1/2">Equity:</span>
                  <span className="font-semibold">{selectedStartup.equityPercentage || 'N/A'}%</span>
                </p>
                <p className="text-gray-300 flex items-center">
                  <span className="font-medium text-red-400 w-1/2">Invested Amount:</span>
                  <span className="font-semibold">₹{selectedStartup.askAmount?.toLocaleString() || 'N/A'}</span>
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-gray-300 flex items-center">
                  <span className="font-medium text-yellow-400 w-1/2">Country:</span>
                  <span className="font-semibold">{selectedStartup.country || 'N/A'}</span>
                </p>
                <p className="text-gray-300 flex items-center">
                  <span className="font-medium text-pink-400 w-1/2">Team Size:</span>
                  <span className="font-semibold">{selectedStartup.teamSize || 'N/A'}</span>
                </p>
                <p className="text-gray-300 flex items-center">
                  <span className="font-medium text-blue-400 w-1/2">Founded Year:</span>
                  <span className="font-semibold">{selectedStartup.foundedYear || 'N/A'}</span>
                </p>
                <p className="text-gray-300 flex items-center">
                  <span className="font-medium text-orange-400 w-1/2">Profit Rate:</span>
                  <span className="font-semibold">{selectedStartup.profitRate || 'N/A'}%</span>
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

export default InvestorDashboard;
