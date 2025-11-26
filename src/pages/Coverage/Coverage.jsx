import React, { useRef } from 'react';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useLoaderData } from 'react-router';
const Coverage = () => {
  const position = [23.685, 90.3563];
  const serviceCenters = useLoaderData();
  const mapRef = useRef(null);

  const handleSearch = e => {
    e.preventDefault();

    const location = e.target.location.value;

    const district = serviceCenters.find(c =>
      c.district.toLowerCase().includes(location.toLowerCase())
    );
    if (district) {
      const coord = [district.latitude, district.longitude];
      mapRef.current.flyTo(coord, 14);
    }
  };
  return (
    <section className="my-15 lg:my-25 lg:max-w-10/12 mx-auto px-4 bg-white shadow-2xl rounded-2xl p-50 lg:p-10">
      <h2 className="text-5xl text-secondary font-semibold">
        We are available in 64 districts
      </h2>
      <div className="my-8 max-w-2xl">
        {/* search  */}
        <form onSubmit={handleSearch}>
          <label className="input w-full">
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
              type="search"
              className="grow"
              name="location"
              placeholder="Search"
            />
          </label>
        </form>
      </div>
      {/* Map container */}
      <div className="">
        <h3 className="text-2xl font-semibold text-secondary">
          We deliver almost all over Bangladesh
        </h3>
        <div className="border w-full h-[400px] lg:h-[600px] my-5 overflow-hidden">
          <MapContainer
            center={position}
            zoom={8}
            scrollWheelZoom={false}
            className="h-[400px] lg:h-[600px]"
            ref={mapRef}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {serviceCenters.map((center, index) => (
              <Marker
                key={index}
                position={[center?.latitude, center?.longitude]}
              >
                <Popup>
                  <strong>{center?.district}</strong> <br /> Service Area:{' '}
                  {center?.covered_area.join(', ')}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </section>
  );
};

export default Coverage;
