import axios from "axios";

const API = "http://localhost:5000/api/v1/auth";

export const loginUser = async (data) => {
  try {
    const response = await axios.post(`${API}/login`, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Login failed" };
  }
};