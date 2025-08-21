import { useState, useEffect } from "react";
import { FaCheck, FaTimes } from "react-icons/fa";
import toast from "react-hot-toast";

function PendingApproval() {
    const [submittedForms, setSubmittedForms] = useState([]);
    const [selectedForm, setSelectedForm] = useState(null);
    const [approvalStatus, setApprovalStatus] = useState(null);
    const [rejectionReason, setRejectionReason] = useState("");

    useEffect(() => {
        const storedForms = localStorage.getItem("submittedForms");
        if (storedForms) {
            setSubmittedForms(JSON.parse(storedForms));
        }
    }, []);

    const handleSelectForm = (form) => {
        setSelectedForm(form);
        setApprovalStatus(null);
        setRejectionReason("");
    };

    const handleApprove = () => {
        if (!selectedForm) return;
        const response = { approved: true };
        updateFormStatus(response);
    };

    const handleReject = () => {
        if (!selectedForm) return;
        if (!rejectionReason.trim()) {
            toast.error("Please provide a reason for rejection.");
            return;
        }
        const response = { approved: false, reason: rejectionReason };
        updateFormStatus(response);
    };

    const updateFormStatus = (response) => {
        const updatedForms = submittedForms.filter(
            (form) => form.submissionTime !== selectedForm.submissionTime
        );
        // Update the applicationResponse in localStorage
        localStorage.setItem("applicationResponse", JSON.stringify(response));

        // Show a success toast notification
        toast.success(
            response.approved
                ? "Application approved!"
                : "Application rejected."
        );
        localStorage.setItem("submittedForms", JSON.stringify(updatedForms));
        console.log(updatedForms);
        setSubmittedForms(updatedForms);
        setApprovalStatus(response);
        setSelectedForm(null);
        setRejectionReason("");
    };

    if (submittedForms.length === 0) {
        return (
            <div
                className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-lg shadow-md"
                role="alert"
            >
                <p className="font-bold">No Applications Found</p>
                <p>There are no submitted applications to review.</p>
            </div>
        );
    }

    return (
        <div className=" flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8 bg-gray-100">
            <div className="max-w-3xl w-full space-y-8 bg-white p-8 rounded-xl  border-r-4 border-b-4 border-blue-900 shadow-[4px_4px_10px_0px_rgba(30,58,138,0.5)]">
                <h2 className="text-2xl font-bold mb-6 text-[#000080] border-b pb-2">
                    Pending Approvals
                </h2>
                <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-4">
                        Submitted Forms
                    </h3>
                    <ul className="divide-y divide-gray-200">
                        {submittedForms.map((form, index) => (
                            <li key={index} className="py-4">
                                <button
                                    onClick={() => handleSelectForm(form)}
                                    className="w-full text-left hover:bg-gray-100 p-2 rounded flex justify-between items-center"
                                >
                                    <div>
                                        <p className="font-bold">
                                            {form.title}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            Submitted:{" "}
                                            {new Date(
                                                form.submissionTime
                                            ).toLocaleString()}
                                        </p>
                                    </div>
                                    <p className="text-sm text-gray-600">
                                        {form.fields.find(
                                            (field) =>
                                                field.label === "Full Name"
                                        )?.value || "Unknown"}
                                    </p>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
                {selectedForm && (
                    <div className="mb-6">
                        {selectedForm.fields.map((field, index) => (
                            <div key={index} className="mb-3">
                                <p className="font-bold text-gray-700 text-sm">
                                    {field.label}:
                                </p>
                                <p className="text-gray-600 text-sm">
                                    {field.value || "Not provided"}
                                </p>
                            </div>
                        ))}
                        <div className="flex items-center justify-between mt-4">
                            <button
                                onClick={handleApprove}
                                className="bg-blue-800 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg focus:outline-none focus:shadow-outline transition duration-300 ease-in-out flex items-center"
                            >
                                <FaCheck className="mr-2" /> Approve
                            </button>
                            <div className="flex-1 mx-4">
                                <input
                                    type="text"
                                    value={rejectionReason}
                                    onChange={(e) =>
                                        setRejectionReason(e.target.value)
                                    }
                                    placeholder="Reason for rejection"
                                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                                />
                            </div>
                            <button
                                onClick={handleReject}
                                className="bg-red-700 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg focus:outline-none focus:shadow-outline transition duration-300 ease-in-out flex items-center"
                            >
                                <FaTimes className="mr-2" /> Reject
                            </button>
                        </div>
                    </div>
                )}
                {approvalStatus && (
                    <div
                        className={`mt-4 bg-${
                            approvalStatus.approved ? "green" : "red"
                        }-100 border-l-4 border-${
                            approvalStatus.approved ? "green" : "red"
                        }-500 text-${
                            approvalStatus.approved ? "green" : "red"
                        }-700 p-4 rounded-lg shadow-md`}
                        role="alert"
                    >
                        <p className="font-bold">
                            {approvalStatus.approved
                                ? "Application Approved"
                                : "Application Rejected"}
                        </p>
                        {!approvalStatus.approved && (
                            <p>Reason: {approvalStatus.reason}</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default PendingApproval;
