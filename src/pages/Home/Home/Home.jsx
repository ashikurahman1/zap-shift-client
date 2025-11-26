import React from 'react';
import Banner from '../Banner/Banner';
import Reviews from '../Reviews/Reviews';
import Brand from '../Brand/Brand';
import HowItWorks from '../HowItWorks/HowItWorks';

const reviewsPromise = fetch('/reviews.json').then(res => res.json());
const Home = () => {
  return (
    <div className="lg:max-w-10/12 mx-auto px-4">
      <Banner />
      <HowItWorks />
      <Brand />
      <Reviews reviewsPromise={reviewsPromise} />
    </div>
  );
};

export default Home;
