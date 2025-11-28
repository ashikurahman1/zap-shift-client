import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { FaUserShield } from 'react-icons/fa';
import { FiShieldOff } from 'react-icons/fi';
import Swal from 'sweetalert2';

const UsersManagement = () => {
  const [search, setSearch] = useState('');
  const axiosSecure = useAxiosSecure();
  const { refetch, data: users = [] } = useQuery({
    // কুয়েরি কি তে সার্চটেক্সটা দিতে হবে নাহলে ডেটা লোড হবে না যদি কুয়েরি পাঠাইও
    queryKey: ['users', search],
    queryFn: async () => {
      const res = await axiosSecure.get(`/users?searchText=${search}`);
      return res.data;
    },
  });

  const handleMakeUser = user => {
    const roleInfo = { role: 'admin' };

    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    }).then(result => {
      if (result.isConfirmed) {
        axiosSecure.patch(`/users/${user._id}/role`, roleInfo).then(res => {
          if (res.data.modifiedCount) {
            refetch();
            Swal.fire({
              position: 'top-end',
              icon: 'success',
              title: `${user.displayName} marked as an Admin `,
              showConfirmButton: false,
              timer: 2000,
            });
          }
        });
      }
    });
  };
  const handleMakeRider = user => {
    const roleInfo = { role: 'rider' };

    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    }).then(result => {
      if (result.isConfirmed) {
        axiosSecure.patch(`/users/${user._id}/role`, roleInfo).then(res => {
          if (res.data.modifiedCount) {
            refetch();
            Swal.fire({
              position: 'top-end',
              icon: 'success',
              title: `${user.displayName} marked as an rider `,
              showConfirmButton: false,
              timer: 2000,
            });
          }
        });
      }
    });
  };
  const handleRemoveAdmin = user => {
    const roleInfo = { role: 'user' };
    axiosSecure.patch(`/users/${user._id}/role`, roleInfo).then(res => {
      if (res.data.modifiedCount) {
        refetch();
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: `${user.displayName} removed from Admin `,
          showConfirmButton: false,
          timer: 2000,
        });
      }
    });
  };

  return (
    <div>
      <h2 className="text-5xl">Manage Users {users.length} </h2>

      <div>
        <label className="input">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            onChange={e => setSearch(e.target.value)}
            type="search"
            className="grow"
            placeholder="Search user"
          />
        </label>
        <div className="overflow-x-auto">
          <table className="table table-zebra">
            {/* head */}
            <thead>
              <tr>
                <th>SL</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Photo</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, i) => (
                <tr key={i}>
                  <th>{i + 1} </th>
                  <td>{user.displayName} </td>
                  <td>{user.email} </td>
                  <td>
                    {' '}
                    <p
                      className={`badge ${
                        user.status === 'pending'
                          ? 'text-yellow-500 bg-yellow-200'
                          : user.status === 'approved'
                          ? 'text-green-800 bg-green-200'
                          : 'text-red-500 bg-red-200'
                      }`}
                    >
                      {user.role}
                    </p>{' '}
                  </td>
                  <td>
                    <img src={user?.photoURL} alt="" className="w-10" />
                  </td>
                  <td>
                    <div>
                      {user.role === 'admin' ? (
                        <button
                          onClick={() => handleRemoveAdmin(user)}
                          className="btn bg-red-500"
                        >
                          Remove Admin
                        </button>
                      ) : (
                        <>
                          <button
                            onClick={() => handleMakeUser(user)}
                            className="btn bg-green-500"
                          >
                            Make Admin
                          </button>
                          <button
                            onClick={() => handleMakeRider(user)}
                            className="btn bg-green-500"
                          >
                            Make Rider
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UsersManagement;
