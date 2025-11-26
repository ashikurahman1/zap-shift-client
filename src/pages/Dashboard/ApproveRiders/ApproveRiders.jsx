import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { FaEye, FaUserCheck } from 'react-icons/fa';
import { IoPersonRemoveSharp } from 'react-icons/io5';
import { FaTrashCan } from 'react-icons/fa6';
import Swal from 'sweetalert2';
const ApproveRiders = () => {
  const axiosSecure = useAxiosSecure();
  const { refetch, data: riders = [] } = useQuery({
    queryKey: ['riders', 'pending'],
    queryFn: async () => {
      const res = await axiosSecure.get('/riders');
      return res.data;
    },
  });

  const updateRiderStatus = (rider, status) => {
    const updateInfo = { status: status, email: rider.riderEmail };

    axiosSecure.patch(`/riders/${rider._id}`, updateInfo).then(res => {
      if (res.data.modifiedCount) {
        refetch();
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: `Rider status is set to ${status}`,
          showConfirmButton: false,
          timer: 2000,
        });
      }
    });
  };

  const handleApproval = rider => {
    updateRiderStatus(rider, 'approved');
  };
  const handleRejection = rider => {
    updateRiderStatus(rider, 'rejected');
  };

  return (
    <div>
      <h2 className="text-5xl">Riders Pending Approval: {riders.length}</h2>

      <div>
        <div className="overflow-x-auto">
          <table className="table table-zebra">
            {/* head */}
            <thead>
              <tr>
                <th>SL</th>
                <th>Name</th>
                <th>Email</th>
                <th>ApplicationStatus</th>
                <th>Work Status</th>
                <th>District</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {riders.map((rider, i) => (
                <tr key={i}>
                  <th>{i + 1} </th>
                  <td>{rider.riderName} </td>
                  <td>{rider.riderEmail} </td>
                  <td>
                    {' '}
                    <p
                      className={`badge ${
                        rider.status === 'pending'
                          ? 'text-yellow-500 bg-yellow-200'
                          : rider.status === 'approved'
                          ? 'text-green-800 bg-green-200'
                          : 'text-red-500 bg-red-200'
                      }`}
                    >
                      {rider.status}
                    </p>{' '}
                  </td>
                  <td>{rider?.workStatus} </td>
                  <td>{rider.riderDistrict} </td>
                  <td>
                    <div>
                      {}
                      <button className="btn">
                        <FaEye />
                      </button>
                      <button
                        onClick={() => handleApproval(rider)}
                        className="btn"
                      >
                        <FaUserCheck />
                      </button>
                      <button
                        onClick={() => handleRejection(rider)}
                        className="btn"
                      >
                        <IoPersonRemoveSharp />
                      </button>
                      <button className="btn">
                        <FaTrashCan />
                      </button>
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

export default ApproveRiders;
