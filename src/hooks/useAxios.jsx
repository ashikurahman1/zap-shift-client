import axios from 'axios';
import React from 'react';
const axiosInstance = axios.create({
  baseURL: 'http://localhost:3000',
  // baseURL: 'https://zap-shift-server-34frz6co4-ashikur-rahmans-projects-a2e93b96.vercel.app/',
});
const useAxios = () => {
  return axiosInstance;
};

export default useAxios;
