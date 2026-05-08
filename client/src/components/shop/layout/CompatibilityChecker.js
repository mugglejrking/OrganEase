import React, { useState, Fragment } from "react";
import Layout from "./index";

const CompatibilityChecker = () => {
  const [formData, setFormData] = useState({
    age: "",
    bloodGroup: "",
    organ: "",
    medicalConditions: [],
  });

  const [result, setResult] = useState(null);

  const conditions = [
    "Diabetes",
    "High Blood Pressure",
    "Active Infection",
    "Cancer (Recent)",
    "Heart Disease",
    "Kidney Disease",
  ];

  const handleConditionChange = (condition) => {
    const newConditions = formData.medicalConditions.includes(condition)
      ? formData.medicalConditions.filter((c) => c !== condition)
      : [...formData.medicalConditions, condition];
    setFormData({ ...formData, medicalConditions: newConditions });
  };

  const checkCompatibility = (e) => {
    e.preventDefault();
    
    // Simplified compatibility logic
    let eligibility = "Eligible";
    let reasons = [];

    if (formData.medicalConditions.length > 0) {
      eligibility = "Conditional";
      reasons.push("Presence of medical conditions requires clinical evaluation.");
    }

    if (parseInt(formData.age) < 18) {
      eligibility = "Not Eligible";
      reasons.push("Must be at least 18 years old to register as a donor.");
    }

    setResult({ eligibility, reasons });
  };

  return (
    <div className="max-w-4xl mx-auto p-8 my-10 bg-white shadow-xl rounded-2xl">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-6">Donor Compatibility Checker</h2>
      <p className="text-gray-600 mb-8">
        This tool provides a preliminary assessment of your eligibility for organ donation based on general guidelines. 
        Final eligibility is always determined by medical professionals.
      </p>

      <form onSubmit={checkCompatibility} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Your Age</label>
            <input
              type="number"
              required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-yellow-500 focus:border-yellow-500"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Blood Group</label>
            <select
              required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-yellow-500 focus:border-yellow-500"
              value={formData.bloodGroup}
              onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
            >
              <option value="">Select Blood Group</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Pre-existing Medical Conditions (Check all that apply)</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {conditions.map((condition) => (
              <label key={condition} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  className="h-4 w-4 text-yellow-600 focus:ring-yellow-500 border-gray-300 rounded"
                  checked={formData.medicalConditions.includes(condition)}
                  onChange={() => handleConditionChange(condition)}
                />
                <span className="text-sm text-gray-700">{condition}</span>
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-yellow-800 text-white font-bold py-3 rounded-lg hover:bg-yellow-900 transition-colors shadow-lg"
        >
          Check Eligibility
        </button>
      </form>

      {result && (
        <div className={`mt-10 p-6 rounded-xl border ${
          result.eligibility === "Eligible" ? "bg-green-50 border-green-200" : 
          result.eligibility === "Conditional" ? "bg-yellow-50 border-yellow-200" : "bg-red-50 border-red-200"
        }`}>
          <div className="flex items-center space-x-3 mb-3">
            <span className={`text-xl font-bold ${
              result.eligibility === "Eligible" ? "text-green-800" : 
              result.eligibility === "Conditional" ? "text-yellow-800" : "text-red-800"
            }`}>
              Result: {result.eligibility}
            </span>
          </div>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            {result.reasons.length > 0 ? (
              result.reasons.map((reason, i) => <li key={i}>{reason}</li>)
            ) : (
              <li>Based on the information provided, you appear to be eligible to register as a donor.</li>
            )}
          </ul>
          <p className="mt-4 text-sm text-gray-500 italic">
            * Please consult with a transplant coordinator for a definitive assessment.
          </p>
        </div>
      )}
    </div>
  );
};

const CompatibilityCheckerPage = () => {
  return <Layout children={<CompatibilityChecker />} />;
};

export default CompatibilityCheckerPage;
