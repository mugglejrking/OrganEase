import React, { Fragment, useState, useEffect } from "react";
import Layout from "../layout";
import { registerDonor, getDonorDetails } from "./FetchApi";

const DonorRegistrationComponent = () => {
  const [donor, setDonor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    bloodGroup: "",
    organs: [],
    medicalHistory: "",
    address: "",
    phone: "",
    error: false,
    success: false,
  });

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
  const availableOrgans = ["Kidney", "Liver", "Heart", "Lung", "Pancreas", "Cornea"];

  useEffect(() => {
    const fetchDonor = async () => {
      const user = JSON.parse(localStorage.getItem("jwt"))?.user?._id;
      if (user) {
        const res = await getDonorDetails(user);
        if (res && res.Donor) {
          setDonor(res.Donor);
        }
      }
      setLoading(false);
    };
    fetchDonor();
  }, []);

  const handleOrganChange = (organ) => {
    const newOrgans = formData.organs.includes(organ)
      ? formData.organs.filter((o) => o !== organ)
      : [...formData.organs, organ];
    setFormData({ ...formData, organs: newOrgans });
  };

  const submitForm = async (e) => {
    e.preventDefault();
    if (!formData.bloodGroup || formData.organs.length === 0 || !formData.address || !formData.phone) {
      return setFormData({ ...formData, error: "Please fill all required fields" });
    }
    const user = JSON.parse(localStorage.getItem("jwt")).user._id;
    const res = await registerDonor({
      user,
      bloodGroup: formData.bloodGroup,
      organsToDonate: formData.organs,
      medicalHistory: formData.medicalHistory,
      address: formData.address,
      phone: formData.phone,
    });
    if (res.success) {
      setFormData({ ...formData, success: res.success, error: false });
      window.location.reload();
    } else {
      setFormData({ ...formData, error: res.error, success: false });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-700"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col items-center justify-center py-24 px-4 md:px-12">
        {donor ? (
          <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-lg border-4 border-yellow-700">
            {/* ... Donor Card ... */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-3xl font-black text-yellow-800 uppercase tracking-tighter">Donor Card</h2>
                <p className="text-xs text-gray-400 font-bold uppercase">OrganEase Official Member</p>
              </div>
              <div className="bg-red-600 text-white px-4 py-2 rounded-xl font-black text-2xl">
                {donor.bloodGroup}
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase">Member Name</p>
                <p className="text-xl font-bold text-gray-800">{donor.user.name}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase">Organs Pledged</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {donor.organsToDonate.map((o, i) => (
                    <span key={i} className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-md font-bold uppercase">
                      {o}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-6 border-t border-gray-100 flex justify-between items-center">
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Member Since</p>
                  <p className="text-sm font-bold text-gray-600">{new Date(donor.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Status</p>
                  <p className="text-sm font-black text-green-600 uppercase italic">Verified Member</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-2xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Become a Member</h2>
              <p className="text-gray-600 max-w-xl mx-auto">
                By registering as an organ donor, you give the gift of life. One donor can save up to eight lives.
              </p>
            </div>
            <div className="bg-white shadow-xl rounded-2xl p-8 w-full border border-gray-100">
              {formData.error && <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6 font-medium">{formData.error}</div>}
              <form onSubmit={submitForm} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Blood Group *</label>
                    <select
                      className="w-full border-2 border-gray-100 rounded-xl p-3 focus:border-yellow-700 focus:outline-none transition-all"
                      value={formData.bloodGroup}
                      onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value, error: false })}
                    >
                      <option value="">Select Blood Group</option>
                      {bloodGroups.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Phone Number *</label>
                    <input
                      type="text"
                      className="w-full border-2 border-gray-100 rounded-xl p-3 focus:border-yellow-700 focus:outline-none transition-all"
                      placeholder="+91 XXXXX XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value, error: false })}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Organs to Donate *</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {availableOrgans.map((organ) => (
                      <div
                        key={organ}
                        onClick={() => handleOrganChange(organ)}
                        className={`cursor-pointer p-3 rounded-xl border-2 text-center transition-all ${
                          formData.organs.includes(organ)
                            ? "bg-yellow-700 border-yellow-700 text-white font-bold"
                            : "bg-white border-gray-100 text-gray-600 hover:border-yellow-200"
                        }`}
                      >
                        {organ}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Full Address *</label>
                  <textarea
                    className="w-full border-2 border-gray-100 rounded-xl p-3 focus:border-yellow-700 focus:outline-none transition-all"
                    rows="3"
                    placeholder="Your residential address..."
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value, error: false })}
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-yellow-700 hover:bg-yellow-800 text-white font-black py-4 rounded-xl shadow-lg transform hover:scale-[1.02] transition-all uppercase tracking-widest"
                >
                  Register Me as a Member
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const DonorRegistration = () => {
  return (
    <Layout>
      <DonorRegistrationComponent />
    </Layout>
  );
};

export default DonorRegistration;
