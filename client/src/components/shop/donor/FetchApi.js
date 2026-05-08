import axios from "axios";
const apiURL = process.env.REACT_APP_API_URL;

export const registerDonor = async (donorData) => {
  const token = localStorage.getItem("jwt") ? JSON.parse(localStorage.getItem("jwt")).token : "";
  try {
    let res = await axios.post(`${apiURL}/api/donor/register-donor`, donorData, {
      headers: { token: `Bearer ${token}` }
    });
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const getDonorDetails = async (uId) => {
  const token = localStorage.getItem("jwt") ? JSON.parse(localStorage.getItem("jwt")).token : "";
  try {
    let res = await axios.post(`${apiURL}/api/donor/donor-details`, { uId }, {
      headers: { token: `Bearer ${token}` }
    });
    return res.data;
  } catch (error) {
    console.log(error);
  }
};
