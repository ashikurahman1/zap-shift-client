import axios from 'axios';
import React from 'react';
import { useEffect } from 'react';
import useAuth from './useAuth';
import { useNavigate } from 'react-router';

const axiosSecure = axios.create({
  // baseURL: 'http://localhost:3000',
  baseURL:
    'https://zap-shift-server-34frz6co4-ashikur-rahmans-projects-a2e93b96.vercel.app/',
});
const useAxiosSecure = () => {
  const navigate = useNavigate();
  const { user, userLogout } = useAuth();
  useEffect(() => {
    // Intercept request
    const reqInterceptor = axiosSecure.interceptors.request.use(config => {
      // const token = await auth.currentUser.getIdToken(true)
      config.headers.Authorization = `Bearer ${user?.accessToken}`;
      return config;
    });

    // Interceptor response
    const resInterceptor = axiosSecure.interceptors.response.use(
      response => {
        return response;
      },
      error => {
        console.log(error);
        const statusCode = error.status;
        if (statusCode === 401 || statusCode === 403) {
          userLogout().then(() => {
            navigate('/login');
          });
        }
        return Promise.reject(error);
      }
    );

    return () => {
      // বের করে দেয়া eject
      axiosSecure.interceptors.request.eject(reqInterceptor);
      axiosSecure.interceptors.request.eject(resInterceptor);
    };
  }, [navigate, user, userLogout]);

  return axiosSecure;
};

export default useAxiosSecure;
