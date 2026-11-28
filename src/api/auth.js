import config from "@/config/config";
import axios from "axios";

export const getAuthErrorMessage = (error, fallback) => {
  const responseMessage = error?.response?.data?.message;
  const responseError = error?.response?.data?.error;

  if (typeof responseMessage === "string" && responseMessage.trim()) {
    return responseMessage;
  }

  if (typeof responseError === "string" && responseError.trim()) {
    return responseError;
  }

  if (typeof error?.message === "string" && error.message.trim()) {
    return error.message;
  }

  return fallback;
};

export const login = async (data) => {
  return await axios.post(`${config.apiUrl}/api/auth/login`, data);
};

export const signUp = async (data) => {
  return await axios.post(`${config.apiUrl}/api/auth/register`, data);
};

export const logout = async (data) => {
  return await axios.post(`${config.apiUrl}/api/auth/logout`);
};

export const forgotPassword = async (data) => {
  return await axios.post(`${config.apiUrl}/api/auth/forgot-password`, data);
};

export const resetPassword = async (data) => {
  return await axios.post(`${config.apiUrl}/api/auth/reset-password`, data);
};
