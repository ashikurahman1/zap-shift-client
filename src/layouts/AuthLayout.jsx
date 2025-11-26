import React from 'react';
import Logo from '../components/Logo/Logo';
import AuthImg from '../assets/authImage.png';
import { Outlet } from 'react-router';

const AuthLayout = () => {
  return (
    <div className="lg:max-w-10/12 mx-auto">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 justify-between  ">
        {/* Left */}
        <div className="w-full lg:flex-1 pt-10 px-4">
          <Logo></Logo>
          <div className="mt-10">
            <Outlet></Outlet>
          </div>
        </div>
        <div className="w-full lg:flex-1 bg-primary/20 min-h-screen items-center justify-center flex">
          <img src={AuthImg} alt="Auth Image" />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
