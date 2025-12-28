import { useState } from "react";
import useForm from "./CustomHooks/UseForm";

export default function App() {
  const { value, Formhandle, Formreset } = useForm();
  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData({ ...value }); 
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800">
          User Details Form
        </h2>

        {/* Name */}
        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Name:</label>
          <input
            type="text"
            name="Name"
            value={value.Name}
            onChange={Formhandle}
            placeholder="Enter Your Name"
            className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Age */}
        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Age:</label>
          <input
            type="number"
            name="Age"
            value={value.Age}
            onChange={Formhandle}
            placeholder="Enter Your Age"
            className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Email:</label>
          <input
            type="email"
            name="Email"
            value={value.Email}
            onChange={Formhandle}
            placeholder="Enter Your Email"
            className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Phone */}
        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Phone:</label>
          <input
            type="tel"
            name="Phone"
            value={value.Phone}
            onChange={Formhandle}
            placeholder="Enter Your Phone Number"
            className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Address */}
        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Address:</label>
          <textarea
            name="Address"
            value={value.Address}
            onChange={Formhandle}
            placeholder="Enter Your Address"
            rows="3"
            className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          ></textarea>
        </div>

        {/* Buttons */}
        <div className="flex space-x-2">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 transition"
          >
            Submit
          </button>
          <button
            type="button"
            onClick={Formreset}
            className="flex-1 bg-gray-300 text-gray-800 p-2 rounded-xl hover:bg-gray-400 transition"
          >
            Reset
          </button>
        </div>
      </form>


      {/* Display Data */}
      {submittedData && (
        <div className="bg-white p-4 mt-4 rounded-xl shadow-md w-full max-w-md">
          <h3 className="text-xl font-semibold mb-2">Student Details:</h3>
          <p>Name: {submittedData.Name}</p>
          <p>Age: {submittedData.Age}</p>
          <p>Email: {submittedData.Email}</p>
          <p>Phone: {submittedData.Phone}</p>
          <p>Address: {submittedData.Address}</p>
        </div>
      )}
    </div>
  );
}
