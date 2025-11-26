import React from 'react';

const Container = ({ children }) => {
  return (
    <div className="lg:max-w-10/12 mx-auto container px-4">{children}</div>
  );
};

export default Container;
