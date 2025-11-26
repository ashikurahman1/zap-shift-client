import React from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useLoaderData, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import useAuth from '../../hooks/useAuth';

const SendParcel = () => {
  const axiosSecure = useAxiosSecure();
  const { register, handleSubmit, control } = useForm();
  const navigate = useNavigate();
  const { user } = useAuth();

  const serviceCenters = useLoaderData();
  const regionsDuplicate = serviceCenters.map(r => r.region);
  const regions = [...new Set(regionsDuplicate)];

  const senderRegion = useWatch({ control, name: 'senderRegion' });
  const receiverRegion = useWatch({ control, name: 'receiverRegion' });

  const districtsByRegion = region => {
    const regionDistrict = serviceCenters.filter(c => c.region === region);
    const districts = regionDistrict.map(d => d.district);
    return districts;
  };

  const handleAddParcel = data => {
    console.log(data);
    const isDocument = data.parcelType === 'document';
    const isSameDistrict = data.senderDistrict === data.receiverDistrict;
    const parcelWeight = parseFloat(data.parcelWeight);
    let cost = 0;

    if (isDocument) {
      cost = isSameDistrict ? 60 : 80;
    } else {
      if (parcelWeight < 3) {
        cost = isSameDistrict ? 110 : 150;
      } else {
        const minCharge = isSameDistrict ? 110 : 150;
        const extraWeight = parcelWeight - 3;
        const extraCharge = isSameDistrict
          ? extraWeight * 40
          : extraWeight * 40 + 40;
        cost = minCharge + extraCharge;
      }
    }

    data.cost = cost;

    Swal.fire({
      title: 'Agree with the Cost?',
      text: `You have to pay ${cost}`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, take it',
    }).then(result => {
      if (result.isConfirmed) {
        axiosSecure
          .post('/parcels', { ...data, email: user.email })
          .then(res => {
            console.log(res.data);
            if (res.data.acknowledged && res.data.insertedId) {
              navigate('/dashboard/my-parcels');
              Swal.fire({
                title: 'Parcel Added!',
                text: 'Parcel has created, Please pay',
                icon: 'success',
              });
            }
          })
          .catch(err => {
            console.log('Parcel not added ');
          });
      }
    });
  };
  return (
    <section className="py-15 px-4 ">
      <div className="lg:max-w-10/12 mx-auto shadow-md rounded-md p-5 lg:p-10">
        <h2 className="text-3xl lg:text-5xl font-semibold text-secondary">
          Send A Parcel
        </h2>
        <hr className="my-8 text-neutral-300" />
        <h3 className="text-2xl lg:text-3xl text-secondary font-semibold mb-5">
          Enter your parcel details
        </h3>
        <form onSubmit={handleSubmit(handleAddParcel)}>
          <div className="flex gap-10">
            <label>
              <input
                type="radio"
                value="document"
                {...register('parcelType')}
                defaultChecked
                className="radio text-secondary"
              />{' '}
              Document
            </label>
            <label>
              <input
                type="radio"
                value="no-document"
                {...register('parcelType')}
                className="radio text-secondary"
              />{' '}
              Non Document
            </label>
          </div>
          <div className="flex flex-col lg:flex-row my-4 justify-between gap-10">
            <div className="w-full lg:w-1/2">
              {' '}
              <label>Parcel Name</label>
              <input
                type="text"
                placeholder="Parcel Name"
                {...register('parcelName')}
                className="input w-full"
              />
            </div>
            <div className="w-full lg:w-1/2">
              {' '}
              <label>Parcel Weight (KG)</label>
              <input
                type="text"
                placeholder="Parcel Weight (KG)"
                {...register('parcelWeight')}
                className="input w-full"
              />
            </div>
          </div>
          <hr className="text-neutral-300 my-5" />

          <div className="flex flex-col lg:flex-row my-4 justify-between gap-5 lg:gap-10">
            <div className="w-full lg:w-1/2">
              <h4 className="font-semibold text-secondary text-xl mb-4">
                Sender Details
              </h4>
              <div className="flex mb-3 flex-col lg:flex-row justify-between gap-5">
                <div className="w-full lg:w-1/2">
                  <label>Sender Name</label>
                  <input
                    type="text"
                    placeholder="Sender Name"
                    {...register('senderName')}
                    className="input w-full"
                  />
                </div>
                <div className="w-full lg:w-1/2">
                  <label>Sender Pickup Wire house</label>
                  <select
                    {...register('pickupWirehouse')}
                    className="select w-full"
                  >
                    <option value="" selected disabled>
                      Select wire house
                    </option>

                    <option value="Dhaka">Dhaka</option>
                    <option value="Sylhet">Sylhet</option>
                    <option value="Chattogram">Chattogram</option>
                  </select>
                </div>
              </div>
              <div className="mb-5 flex flex-col lg:flex-row justify-between gap-5">
                <div className="w-full lg:w-1/2">
                  <label>Address</label>
                  <input
                    type="text"
                    placeholder="Sender Address"
                    {...register('senderAddress')}
                    className="input w-full"
                  />
                </div>
                <div className="w-full lg:w-1/2 ">
                  <label>Sender Contact No</label>
                  <input
                    type="number"
                    className="input w-full"
                    placeholder="Sender Contact No"
                    {...register('senderContact')}
                  />
                </div>
              </div>
              <div className="mb-4">
                <label>Your Region</label>
                <select
                  defaultValue={'Select your region'}
                  {...register('senderRegion')}
                  className="select w-full"
                >
                  <option disabled={true}>Select your region</option>
                  {regions.map((r, i) => (
                    <option key={i} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <label> District</label>
                <select
                  defaultValue={'Pick a District'}
                  {...register('senderDistrict')}
                  className="select w-full"
                >
                  <option disabled={true}>Pick a District</option>
                  {districtsByRegion(senderRegion).map((r, i) => (
                    <option key={i} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label>Pickup Instruction</label>
                <textarea
                  className="textarea w-full "
                  rows={4}
                  {...register('pickupInstruction')}
                ></textarea>
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <h4 className="font-semibold text-secondary text-xl mb-4">
                Receiver Details
              </h4>
              <div className="flex mb-3 flex-col lg:flex-row justify-between gap-5">
                <div className="w-full lg:w-1/2">
                  <label>Receiver Name</label>
                  <input
                    type="text"
                    placeholder="Receiver Name"
                    {...register('receiverName')}
                    className="input w-full"
                  />
                </div>
                <div className="w-full lg:w-1/2">
                  <label>Receiver delivery wire house </label>
                  <select
                    {...register('receiverWireHouse')}
                    className="select w-full"
                  >
                    <option value="" selected disabled>
                      Select wire house
                    </option>
                    <option value="Dhaka">Dhaka</option>
                    <option value="Sylhet">Sylhet</option>
                    <option value="Chattogram">Chattogram</option>
                  </select>
                </div>
              </div>
              <div className="mb-5 flex flex-col lg:flex-row justify-between gap-5">
                <div className="w-full lg:w-1/2">
                  <label>Receiver Address</label>
                  <input
                    type="text"
                    placeholder="Address"
                    {...register('receiverAddress')}
                    className="input w-full"
                  />
                </div>
                <div className="w-full lg:w-1/2 ">
                  <label>Receiver Contact No</label>
                  <input
                    type="number"
                    className="input w-full"
                    placeholder="Receiver Contact No"
                    {...register('receiverContact')}
                  />
                </div>
              </div>
              <div className="mb-4">
                <label>Receiver Region</label>

                <select
                  defaultValue={'Select your region'}
                  {...register('receiverRegion')}
                  className="select w-full"
                >
                  <option disabled={true}>Select your region</option>
                  {regions.map((r, i) => (
                    <option value={r}>{r}</option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <label>Receiver District</label>

                <select
                  defaultValue={'Select your district'}
                  {...register('receiverDistrict')}
                  className="select w-full"
                >
                  <option disabled={true}>Select receiver District</option>
                  {/* {regions.map((r, i) => (
                    <option value={r}>{r}</option>
                  ))} */}
                  {districtsByRegion(receiverRegion).map((d, i) => (
                    <option key={i} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label>Delivery Instruction</label>
                <textarea
                  className="textarea w-full "
                  rows={4}
                  {...register('deliveryInstruction')}
                ></textarea>
              </div>
            </div>
          </div>
          <p className="text-primary font-semibold">
            * PickUp Time 4pm-7pm Approx.
          </p>
          <input
            type="submit"
            value="Proceed to Confirm Booking"
            className="btn btn-primary w-full text-secondary my-5"
          />
        </form>
      </div>
    </section>
  );
};

export default SendParcel;
