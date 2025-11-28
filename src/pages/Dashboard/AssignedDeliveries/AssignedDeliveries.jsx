import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import Swal from 'sweetalert2';
const AssignedDeliveries = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const { data: parcels = [], refetch } = useQuery({
    queryKey: ['parcels', user.email, 'assign-pickup'],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `http://localhost:3000/parcels/rider?riderEmail=${user.email}&deliveryStatus=rider-assign`
      );
      return res.data;
    },
  });

  const handleDeliveryStatusUpdate = (parcel, status) => {
    const updateStatus = {
      deliveryStatus: status, // 'rider-arriving'
      riderId: parcel.riderId,
      trackingId: parcel.trackingId,
    };
    let message = `Parcel status is updated with ${status.split('_').join('')}`;

    axiosSecure
      .patch(`/parcels/${parcel._id}/status`, updateStatus)
      .then(res => {
        if (res.data.modifiedCount) {
          refetch();
          Swal.fire({
            position: 'top-end',
            icon: 'success',
            title: message,
            showConfirmButton: false,
            timer: 1500,
          });
        }
      })
      .catch(err => {
        console.log(err);
      });
  };
  return (
    <div>
      <h2 className="text-4xl">Parcels pending pickup: {parcels.length} </h2>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>Name</th>
              <th>Job</th>
              <th>Actions</th>
              <th>Other Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}
            {parcels.map((parcel, i) => (
              <tr key={i}>
                <th>{i + 1}</th>
                <td>{parcel.parcelName} </td>
                <td>Quality Control Specialist</td>
                <td>
                  {parcel.deliveryStatus === 'rider-assign' ? (
                    <>
                      <button
                        onClick={() =>
                          handleDeliveryStatusUpdate(parcel, 'rider-arriving')
                        }
                        className="btn btn-primary"
                      >
                        Accept
                      </button>
                      <button className="btn btn-error ml-2">Reject</button>
                    </>
                  ) : (
                    <>
                      <span>Delivery Accepted</span>
                    </>
                  )}
                </td>
                <td>
                  <button
                    onClick={() =>
                      handleDeliveryStatusUpdate(parcel, 'parcel_picked_up')
                    }
                    className="btn btn-primary"
                  >
                    Marked as Picked up
                  </button>
                  <button
                    onClick={() =>
                      handleDeliveryStatusUpdate(parcel, 'parcel_delivered')
                    }
                    className="btn btn-primary ml-2"
                  >
                    Marked as Delivered{' '}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AssignedDeliveries;
