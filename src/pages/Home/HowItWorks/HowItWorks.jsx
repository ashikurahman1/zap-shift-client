import React from 'react';
import {
  FcApproval,
  FcCamera,
  FcDocument,
  FcInTransit,
  FcTimeline,
} from 'react-icons/fc';

const HowItWorks = () => {
  const works = [
    {
      icon: <FcDocument size={60} />,
      title: 'Booking Pick & Drop',
      description:
        'From personal packages to business shipments — we deliver on time, every time.',
    },
    {
      icon: <FcTimeline size={60} />,
      title: 'Schedule Pickup',
      description:
        'Choose your preferred pickup time and location. Our rider arrives as per your schedule.',
    },
    {
      icon: <FcInTransit size={60} />,
      title: 'Real-Time Tracking',
      description:
        'Track your parcel live from pickup to delivery with instant status updates.',
    },
    {
      icon: <FcApproval size={60} />,
      title: 'Fast & Secure Delivery',
      description:
        'Your parcel is delivered safely and efficiently with full delivery confirmation.',
    },
  ];

  return (
    <div className="py-15">
      <h3 className="text-3xl text-center font-bold my-8 text-secondary">
        How it Works
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        {works.map((work, index) => (
          <div
            key={index}
            className="space-y-4 p-5 bg-white shadow-md rounded-md hover:-translate-y-1.5 transition"
          >
            <span className=""> {work?.icon}</span>
            <h4 className="text-2xl font-semibold mt-4">{work?.title}</h4>
            <p>{work?.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowItWorks;
