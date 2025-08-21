import { useState, useEffect } from 'react';

function Status() {
  const [applicationStatus, setApplicationStatus] = useState(null);

  useEffect(() => {
    const storedResponse = localStorage.getItem('applicationResponse');
    if (storedResponse) {
      setApplicationStatus(JSON.parse(storedResponse));
    }
  }, []);

  if (!applicationStatus) {
    return (
      <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-lg shadow-md" role="alert">
        <p className="font-bold">No Application Found</p>
        <p>You haven&apos;t submitted an application yet. Please complete the registration form first.</p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-lg rounded-lg px-8 pt-6 pb-8 mb-4 border-r-4 border-b-4 border-blue-900">
      <h2 className="text-2xl font-bold mb-6 text-[#000080] border-b pb-2">Application Status</h2>
      <div className="mb-4">
        <p className="font-bold text-gray-700">Status:</p>
        <p className={`text-lg font-semibold ${applicationStatus.approved ? 'text-green-600' : 'text-red-600'}`}>
          {applicationStatus.approved ? 'Approved' : 'Not Approved'}
        </p>
      </div>
      {!applicationStatus.approved && applicationStatus.reason && (
        <div className="mb-4">
          <p className="font-bold text-gray-700">Reason:</p>
          <p className="text-gray-600">{applicationStatus.reason}</p>
        </div>
      )}
      {applicationStatus.approved && (
        <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded-lg" role="alert">
          <p className="font-bold">Congratulations!</p>
          <p>Your application has been approved. We will contact you soon with further information.</p>
        </div>
      )}
    </div>
  );
}

export default Status;