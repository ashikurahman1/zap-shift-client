import React from 'react';
import Logo from '../../../components/Logo/Logo';
import { Link, NavLink } from 'react-router';
import useAuth from '../../../hooks/useAuth';

const NavBar = () => {
  const { user, userLogout } = useAuth();

  const links = (
    <>
      <li>
        <NavLink to="">Services</NavLink>
      </li>
      <li>
        <NavLink to="/send-parcel">Send Parcel</NavLink>
      </li>
      <li>
        <NavLink to="/coverage">Coverage</NavLink>
      </li>
      <li>
        <NavLink to="">About Us</NavLink>
      </li>
      <li>
        <NavLink to="">Pricing</NavLink>
      </li>
      <li>
        <NavLink to="/rider">Be a Rider</NavLink>
      </li>

      {user && (
        <>
          <li>
            <NavLink to="/dashboard/my-parcels">My Parcels</NavLink>
          </li>
        </>
      )}
    </>
  );

  const handleLogout = () => {
    userLogout()
      .then(result => {
        console.log('logout success', result);
      })
      .catch(err => {
        console.error(err);
      });
  };
  return (
    <nav className="bg-base-100 p-3">
      <div className="navbar lg:max-w-10/12 mx-auto p-4 shadow-md rounded-xl">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {' '}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{' '}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-100 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <div className=" ">
            <Logo />
          </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 text-[15px] font-semibold">
            {links}
          </ul>
        </div>
        <div className="navbar-end space-x-3">
          {user ? (
            <Link
              onClick={handleLogout}
              to={''}
              className="btn btn-primary text-secondary btn-outline"
            >
              Logout
            </Link>
          ) : (
            <Link
              to={'/login'}
              className="btn btn-primary text-secondary btn-outline"
            >
              Sign In
            </Link>
          )}

          <Link
            to={'/rider'}
            className="btn btn-primary text-secondary hidden lg:flex"
          >
            Be a rider
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
