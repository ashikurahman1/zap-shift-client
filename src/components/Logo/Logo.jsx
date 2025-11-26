import React from 'react';
import { Link } from 'react-router';
import logo from '../../assets/logo.png';
const Logo = () => {
  return (
    <Link to={'/'}>
      <div className="flex items-end">
        <img src={logo} alt="zapShift Logo" className="w-6 lg:w-10" />
        <h3 className="text-xl lg:text-3xl font-bold -ms-2.5">zapShift</h3>
      </div>
    </Link>
  );
};

export default Logo;
