import config from "@/config/config";
import axios from "axios";

export const login = async (data) => {
  localStorage.removeItem("authToken"); //? clear the old account's token first

  const response = await axios.post(`${config.apiUrl}/api/auth/login`, data);

  //? save the token so api.js can send it in the Authorization header
  if (response.data?.token) {
    localStorage.setItem("authToken", response.data.token);
  }

  return response;
};

export const signUp = async (data) => {
  return await axios.post(`${config.apiUrl}/api/auth/register`, data);
};

export const logout = async () => {
  try {
    return await axios.post(`${config.apiUrl}/api/auth/logout`);
  } finally {
    // always remove the token, even if the request fails
    localStorage.removeItem("authToken");
  }
};

export const forgotPassword = async (data) => {
  return await axios.post(`${config.apiUrl}/api/auth/forgot-password`, data);
};

export const resetPassword = async (data) => {
  return await axios.post(`${config.apiUrl}/api/auth/reset-password`, data);
};
