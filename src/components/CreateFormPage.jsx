import { useState, useRef } from "react";
import { FaSave } from "react-icons/fa";
import axios from "axios";
import ayushLogo from "../assets/ayush-ministry.png";

function CreateFormPage() {
  const [formTitle, setFormTitle] = useState("");
  const [formFields, setFormFields] = useState([]);
  const selectRef = useRef(null);

  const predefinedFields = [
    { type: "text", label: "Full Name" },
    { type: "file", label: "Official Photo" },
    { type: "number", label: "Age" },
    {
      type: "select",
      label: "Country of Residence",
      options: [
        "United States",
        "Canada",
        "United Kingdom",
        "Australia",
        "Other",
      ],
    },
    { type: "text", label: "Startup Name" },
    { type: "tel", label: "Contact Number" },
    { type: "text", label: "State" },
    { type: "text", label: "District" },
    { type: "number", label: "Pincode" },
    { type: "email", label: "Email" },
    { type: "date", label: "Registration Date" },
    { type: "text", label: "Registration Number" },
  ];

  const addField = (type, predefinedField = null) => {
    const uniqueId = `field_${Date.now()}_${Math.random()
      .toString(36)
      .substr(2, 9)}`;
    const newField = predefinedField
      ? { ...predefinedField, id: uniqueId }
      : {
        id: uniqueId,
        type,
        label: "",
        options: type === "select" || type === "checkbox" ? [""] : [],
      };

    setFormFields([...formFields, newField]);
    if (selectRef.current) {
      selectRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      title: formTitle,
      fields: formFields.map((field) => ({
        label: field.label,
        type: field.type,
        options: field.options || [],
      })),
    };

    try {

      const response = await axios.post("/api/forms", formData); // Adjust the URL as per your backend
      console.log("Form submitted:", response.data);
      alert("Form created successfully!");
    } catch (error) {
      console.error("Error submitting the form:", error);
      alert("Error submitting form. Please try again.");
    }
  };

  const updateField = (id, key, value) => {
    const newFields = formFields.map((field) =>
      field.id === id ? { ...field, [key]: value } : field
    );
    setFormFields(newFields);
  };

  const addOption = (id) => {
    const newFields = formFields.map((field) =>
      field.id === id ? { ...field, options: [...field.options, ""] } : field
    );
    setFormFields(newFields);
  };

  return (
    <div className="container min-h-screen flex items-center mt-[-100px] justify-center py-8 px-4 sm:px-6 lg:px-8 bg-gray-100">
      <div className="max-w-3xl w-full space-y-8 bg-white p-8 rounded-xl mt-[-100px] border-r-4 border-b-4 border-blue-900 shadow-[4px_4px_10px_0px_rgba(30,58,138,0.5)]">
        <h2 className="mt-4 text-center text-3xl font-extrabold text-blue-900">
          Create Registration Form
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="formTitle"
              className="block text-sm font-medium mb-2 text-gray-700"
            >
              Form Title
            </label>
            <input
              type="text"
              id="formTitle"
              value={formTitle}
              onChange={(e) => setFormTitle(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              required
              placeholder="Enter the official form title"
            />
          </div>
          {formFields.map((field, index) => (
            <div
              key={field.id}
              className="border border-gray-200 p-4 rounded-md"
            >
              <div className="flex justify-between items-center mb-2">
                <label
                  htmlFor={`field-${field.id}`}
                  className="block text-sm font-medium text-gray-700"
                >
                  {`Field ${index + 1}: ${field.label}`}
                </label>
                <span className="text-xs text-gray-500">{field.type}</span>
              </div>
              {(field.type === "select" || field.type === "checkbox") && (
                <div className="mt-2">
                  <p className="text-sm font-medium mb-2 text-gray-700">
                    Options:
                  </p>
                  {field.options.map((option, optionIndex) => (
                    <input
                      key={optionIndex}
                      type="text"
                      value={option}
                      onChange={(e) => {
                        const newOptions = [...field.options];
                        newOptions[optionIndex] = e.target.value;
                        updateField(field.id, "options", newOptions);
                      }}
                      className="w-full p-2 border border-gray-300 rounded-md mb-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder={`Option ${optionIndex + 1}`}
                    />
                  ))}
                  <button
                    type="button"
                    onClick={() => addOption(field.id)}
                    className="mt-1 p-1 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition duration-200"
                  >
                    Add Option
                  </button>
                </div>
              )}
            </div>
          ))}
          <div>
            <select
              ref={selectRef}
              onChange={(e) => {
                if (e.target.value === "custom") {
                  addField("text");
                } else if (e.target.value !== "") {
                  const selectedField =
                    predefinedFields[parseInt(e.target.value)];
                  addField(selectedField.type, selectedField);
                }
              }}
              className="w-full p-2 border border-gray-300 rounded-md bg-white focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Add Field</option>
              {predefinedFields.map((field, index) => (
                <option key={index} value={index}>
                  {field.label}
                </option>
              ))}
              <option value="custom">Custom Field</option>
            </select>
          </div>
          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 p-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out"
            >
              <FaSave className="inline mr-2" /> Create Form
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateFormPage;
