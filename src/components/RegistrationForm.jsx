import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { getForm, submitForm } from "../services/operations/formAPI";
import { useDispatch, useSelector } from "react-redux";

function RegistrationForm() {
    const { token } = useSelector((state) => state.auth);
    const [formData, setFormData] = useState(null);
    const [formValues, setFormValues] = useState({});
    
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchFormData = async () => {
            try {
                const response = await dispatch(getForm(token));
                if (response.success) {
                    setFormData(response.data);
                } else {
                    toast.error("Failed to fetch form data");
                }
            } catch (error) {
                console.error("Error fetching form data:", error);
                toast.error(
                    "Error fetching form data. Please try again later."
                );
            }
        };

        fetchFormData();
    }, [dispatch]);

    const handleInputChange = (fieldId, value) => {
        setFormValues((prevValues) => ({
            ...prevValues,
            [fieldId]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const submittedForm = {
            name: formValues.name,
            startupName: formValues.startupName,
            phoneNumber: formValues.phoneNumber,
            country: formValues.country,
            address: formValues.address,
            field: formValues.field,
            startupRegistrationNumber: formValues.startupRegistrationNumber,
            registrationDate: formValues.registrationDate,
            patentNumber: formValues.patentNumber,
        };

        try {
            const response = await dispatch(submitForm(submittedForm,token));
            if (response.success) {
                toast.success("Form submitted successfully!");
                setFormValues({});
            } else {
                toast.error("Failed to submit form. Please try again.");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            toast.error("Error submitting form. Please try again later.");
        }
    };

    const renderForm = () => {
        if (!formData) return null;

        return (
            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-lg rounded-lg px-8 pt-6 pb-8 mb-4 border-r-4 border-b-4 border-blue-900"
            >
                <h2 className="text-2xl font-bold mb-6 text-[#000080] border-b pb-2">
                    {formData.title}
                </h2>
                {formData.fields.map((field, index) => (
                    <div key={field.id || index} className="mb-6">
                        <label
                            className="block text-gray-700 text-sm font-bold mb-2"
                            htmlFor={field.id || `field-${index}`}
                        >
                            {field.label}
                        </label>
                        {renderField(field)}
                    </div>
                ))}
                <div className="flex items-center justify-between">
                    <button
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg focus:outline-none focus:shadow-outline transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-110"
                        type="submit"
                    >
                        Submit
                    </button>
                </div>
            </form>
        );
    };

    const renderField = (field) => {
        const baseInputClass =
            "shadow-md appearance-none border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline transition duration-300 ease-in-out";

        switch (field.type) {
            case "text":
            case "email":
            case "tel":
            case "number":
            case "date":
                return (
                    <input
                        className={`${baseInputClass} hover:border-blue-500`}
                        id={field.id}
                        type={field.type}
                        placeholder={field.label}
                        value={formValues[field.id] || ""}
                        onChange={(e) =>
                            handleInputChange(field.id, e.target.value)
                        }
                    />
                );
            case "select":
                return (
                    <select
                        className={`${baseInputClass} hover:border-blue-500`}
                        id={field.id}
                        value={formValues[field.id] || ""}
                        onChange={(e) =>
                            handleInputChange(field.id, e.target.value)
                        }
                    >
                        <option value="">Select an option</option>
                        {field.options.map((option, index) => (
                            <option key={index} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                );
            case "file":
                return (
                    <input
                        className={`${baseInputClass} hover:border-blue-500`}
                        id={field.id}
                        type="file"
                        onChange={(e) =>
                            handleInputChange(field.id, e.target.files[0])
                        }
                    />
                );
            default:
                return (
                    <input
                        className={`${baseInputClass} hover:border-blue-500`}
                        id={field.id}
                        type="text"
                        placeholder={field.label}
                        value={formValues[field.id] || ""}
                        onChange={(e) =>
                            handleInputChange(field.id, e.target.value)
                        }
                    />
                );
        }
    };

    return (
        <div className="container mx-auto mt-6 px-4">
            <h1 className="text-3xl font-bold text-[#000080] mb-6 text-center">
                Register Your Startup
            </h1>
            {formData ? (
                <div className="max-w-2xl mx-auto">{renderForm()}</div>
            ) : (
                <div
                    className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-lg shadow-md"
                    role="alert"
                >
                    <p className="font-bold">Notice</p>
                    <p>
                        Loading form data. If this message persists, please
                        check your connection or contact the administrator.
                    </p>
                </div>
            )}
        </div>
    );
}

export default RegistrationForm;
