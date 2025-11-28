import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { MdEdit } from 'react-icons/md';
import { FaMagnifyingGlass } from 'react-icons/fa6';
import { FaTrash } from 'react-icons/fa6';
import Swal from 'sweetalert2';
import { Link } from 'react-router';
// import { Link } from 'react-router';
const MyParcels = () => {
  const { user } = useAuth();
  console.log(user);

  const axiosSecure = useAxiosSecure();

  const { data: parcels = [], refetch } = useQuery({
    queryKey: ['my-parcels', user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/parcels?email=${user?.email}`);

      return res.data;
    },
  });

  const handleDelete = id => {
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
        axiosSecure.delete(`/parcels/${id}`).then(res => {
          if (res.data.deletedCount) {
            refetch();
            Swal.fire({
              title: 'Deleted!',
              text: 'Your parcel request has been deleted.',
              icon: 'success',
            });
          }
        });
      }
    });
  };

  const handlePayment = async parcel => {
    const paymentInfo = {
      cost: parcel.cost,
      parcelId: parcel._id,
      senderEmail: parcel.email,
      parcelName: parcel.parcelName,
      trackingId: parcel.trackingId,
    };
    const res = await axiosSecure.post('/create-checkout-session', paymentInfo);
    console.log(res.data.url);
    window.location.assign(res.data.url);
  };

  return (
    <div>
      <p>My Parcels: {parcels?.length}</p>
      <div>
        <div className="overflow-x-auto">
          <table className="table table-zebra">
            {/* head */}
            <thead>
              <tr>
                <th></th>
                <th>Name</th>
                <th>Cost</th>
                <th>Payment</th>
                <th>Delivery Status </th>
                <th>Tracking Id </th>
                <th>Actions </th>
              </tr>
            </thead>
            <tbody>
              {parcels.map((parcel, i) => (
                <tr key={i}>
                  <th>{i + 1}</th>
                  <td>{parcel?.parcelName}</td>
                  <td>{parcel?.cost}</td>
                  <td>
                    {parcel.paymentStatus == 'paid' ? (
                      <span className="text-green-500">Paid</span>
                    ) : (
                      // <Link to={`/dashboard/payment/${parcel?._id}`}>
                      //   <button className="btn btn-primary text-black btn-sm">
                      //     Pay
                      //   </button>
                      // </Link>
                      <button
                        onClick={() => handlePayment(parcel)}
                        className="btn btn-primary text-black btn-sm"
                      >
                        Pay
                      </button>
                    )}
                  </td>
                  <td>{parcel.deliveryStatus}</td>
                  <td>
                    <Link to={`/parcel-track/${parcel.trackingId}`}>
                      {parcel.trackingId}
                    </Link>
                  </td>
                  <td className="space-x-3">
                    <button className="btn btn-square hover:btn-primary">
                      <MdEdit></MdEdit>
                    </button>
                    <button className="btn btn-square hover:btn-primary">
                      <FaMagnifyingGlass />
                    </button>
                    <button
                      onClick={() => handleDelete(parcel?._id)}
                      className="btn btn-error "
                    >
                      <FaTrash />
                    </button>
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

export default MyParcels;
