import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import axios from 'axios'; // Importing axios

function FormPage() {
  const [formData, setFormData] = useState(null);
  const [formValues, setFormValues] = useState({});

  useEffect(() => {
    const storedForm = localStorage.getItem('createdForm');
    if (storedForm) {
      setFormData(JSON.parse(storedForm));
    }
  }, []);

  const handleInputChange = (fieldId, value) => {
    setFormValues(prevValues => ({
      ...prevValues,
      [fieldId]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const submittedForm = {
      title: formData?.title,
      fields: formData?.fields.map(field => ({
        ...field,
        value: formValues[field.id] || ''
      })),
      submissionTime: new Date().toISOString()
    };

    try {

      const response = await axios.post('/api/submitForm', submittedForm);

      if (response.status === 200) {
        toast.success('Form submitted successfully!');
        setFormValues({});
      } else {
        toast.error('Failed to submit form. Please try again.');
      }

    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error('Error submitting form. Please try again later.');
    }

    const existingSubmissions = JSON.parse(localStorage.getItem('submittedForms')) || [];
    existingSubmissions.push(submittedForm);
    localStorage.setItem('submittedForms', JSON.stringify(existingSubmissions));
  };

  const renderForm = () => {
    if (!formData) return null;

    return (
      <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-lg px-8 pt-6 pb-8 mb-4 border-r-4 border-b-4 border-blue-900">
        <h2 className="text-2xl font-bold mb-6 text-[#000080] border-b pb-2">{formData.title}</h2>
        {formData.fields.map((field, index) => (
          <div key={field.id || index} className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor={field.id || `field-${index}`}>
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
    const baseInputClass = "shadow-md appearance-none border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline transition duration-300 ease-in-out";
    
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
            onChange={(e) => handleInputChange(field.id, e.target.value)}
          />
        );
      case "select":
        return (
          <select
            className={`${baseInputClass} hover:border-blue-500`}
            id={field.id}
            value={formValues[field.id] || ""}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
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
            onChange={(e) => handleInputChange(field.id, e.target.files[0])}
          />
        );
      case "name":
        // Commented out code for future reference:
        // return (
        //   <div className="flex flex-wrap -mx-2">
        //     {field.parts.map((part) => (
        //       <div key={part.name} className="w-full md:w-1/3 px-2 mb-4 md:mb-0">
        //         <input
        //           className={`${baseInputClass} hover:border-blue-500`}
        //           id={`${field.id}-${part.name}`}
        //           type="text"
        //           placeholder={part.label}
        //           value={formValues[`${field.id}-${part.name}`] || ''}
        //           onChange={(e) => handleInputChange(`${field.id}-${part.name}`, e.target.value)}
        //         />
        //       </div>
        //     ))}
        //   </div>
        // );
        return (
          <input
            className={`${baseInputClass} hover:border-blue-500`}
            id={field.id}
            type="text"
            placeholder={field.label}
            value={formValues[field.id] || ""}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto mt-6 px-4">
      <h1 className="text-3xl font-bold text-[#000080] mb-6 text-center">Register Your Startup</h1>
      {formData ? (
        <div className="max-w-2xl mx-auto">
          {renderForm()}
        </div>
      ) : (
        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-lg shadow-md" role="alert">
          <p className="font-bold">Notice</p>
          <p>No form is currently available. Please check back later or contact the administrator.</p>
        </div>
      )}
    </div>
  );
}

export default FormPage;
