import React from 'react';
import Container from '../../components/container/Container';
import { useForm, useWatch } from 'react-hook-form';
import RaiderImg from '../../assets/agent-pending.png';
import { useLoaderData, useNavigate } from 'react-router';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import Swal from 'sweetalert2';
const Rider = () => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const allRegions = useLoaderData();
  const duplicateRegions = allRegions.map(r => r.region);
  const regions = [...new Set(duplicateRegions)];

  const riderRegion = useWatch({ control, name: 'riderRegion' });

  const districtByRegion = region => {
    const regionsDistrict = allRegions.filter(r => r.region === region);
    const districts = regionsDistrict.map(d => d.district);
    return districts;
  };

  const handleBeARider = data => {
    axiosSecure.post('/riders', data).then(res => {
      if (res.data.insertedId) {
        Swal.fire({
          title: 'Success',
          text: 'Your application has been submitted. We will reach out in 7 days',
          icon: 'success',
          timer: 2000,
        });
        navigate('/');
      }
    });
  };
  return (
    <div className="py-15">
      <Container>
        <h2 className="mb-4 text-5xl text-secondary font-semibold">
          Be a rider
        </h2>
        <p className="text-sm lg:tex-lg mb-8 max-w-2xl">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages to business shipments — we deliver on
          time, every time.
        </p>
        <hr className="text-neutral-300" />
        <h4 className="mb-4 text-2xl text-secondary font-semibold">
          Tell us about yourself
        </h4>
        <div className="flex flex-col-reverse lg:flex-row gap-10 ">
          <form
            className="lg:w-1/2 space-y-4"
            onSubmit={handleSubmit(handleBeARider)}
          >
            <div>
              <label>Your name</label>
              <input
                {...register('riderName', { required: true })}
                type="text"
                placeholder="Your name"
                className="input w-full mt-1"
              />
            </div>
            <div>
              <label>Driving License Number</label>
              <input
                {...register('drivingLicense', { required: true })}
                type="text"
                placeholder="Driving License Number"
                className="input w-full mt-1"
              />
            </div>
            <div>
              <label>Your Email</label>
              <input
                {...register('riderEmail', { required: true })}
                type="text"
                placeholder="Your Email"
                className="input w-full mt-1"
              />
            </div>
            <div>
              <label>Your Region</label>

              <select
                defaultValue={'Select your region'}
                {...register('riderRegion', { required: true })}
                className="select w-full"
              >
                <option disabled={true}>Select your region</option>
                {regions.map((region, index) => (
                  <option value={region} key={index}>
                    {region}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label>Your District</label>
              <select
                defaultValue={'Select your District'}
                {...register('riderDistrict', { required: true })}
                className="select w-full"
              >
                <option disabled={true}>Select your District</option>
                {districtByRegion(riderRegion).map((d, i) => (
                  <option key={i} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>NID No</label>
              <input
                {...register('riderNid', { required: true })}
                type="text"
                placeholder="National identification number"
                className="input w-full mt-1"
              />
            </div>
            <div>
              <label>Phone Number</label>
              <input
                {...register('riderPhone', { required: true })}
                type="text"
                placeholder="Phone Number"
                className="input w-full mt-1"
              />
            </div>
            <div>
              <label>Bike Brand Model and Year</label>
              <input
                {...register('riderBikeModel', { required: true })}
                type="text"
                placeholder="Bike Brand Model and Year"
                className="input w-full mt-1"
              />
            </div>
            <div>
              <label>Bike Registration Number</label>
              <input
                {...register('riderBikeRegNum', { required: true })}
                type="text"
                placeholder="Bike Registration Number"
                className="input w-full mt-1"
              />
            </div>
            <div>
              <label>Tell Us About Yourself</label>
              <input
                {...register('riderAbout', { required: true })}
                type="text"
                placeholder="Tell Us About Yourself"
                className="input w-full mt-1"
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary text-black w-full mt-5"
            >
              Submit
            </button>
          </form>
          <div className="lg:w-1/2 flex flex-col items-center">
            <img src={RaiderImg} alt="Raider image" />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Rider;
