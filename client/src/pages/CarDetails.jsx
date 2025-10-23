import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { dummyCarData } from "../assets/assets";
import assets from "../assets/assets";
import Loader from "../components/Loader";
import Footer from "../components/Footer";

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  useEffect(() => {
    const foundCar = dummyCarData.find((item) => item._id === id);
    setCar(foundCar);
  }, [id]);

  // Get today’s date in yyyy-mm-dd format for input min attribute
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  if (!car)
    return (
      <div className="flex justify-center items-center h-96">
        <Loader />
      </div>
    );

  return (
    <>
      <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-16">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mb-6 text-gray-500 cursor-pointer"
        >
          <img
            src={assets.arrow_icon}
            alt=""
            className="rotate-180 opacity-65 h-4"
          />
          Back to all cars
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Left: Car Image and Details */}
          <div className="lg:col-span-2">
            <img
              src={car.image}
              alt={`${car.brand} ${car.model}`}
              className="w-full h-auto md:max-h-96 object-cover rounded-xl shadow-md"
            />

            <div className="space-y-6 mt-6">
              {/* Car Info */}
              <div>
                <h1 className="text-3xl font-bold">
                  {car.brand} {car.model}
                </h1>
                <p className="text-gray-500 text-lg">
                  {car.category} · {car.year}
                </p>
              </div>

              <hr className="border-gray-300 my-6" />

              {/* Car Specifications */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  {
                    icon: assets.users_icon,
                    text: `${car.seating_capacity} Seats`,
                  },
                  { icon: assets.fuel_icon, text: car.fuel_type },
                  { icon: assets.car_icon, text: car.transmission },
                  { icon: assets.location_icon, text: car.location },
                ].map(({ icon, text }) => (
                  <div
                    key={text}
                    className="flex flex-col items-center bg-gray-100 p-4 rounded-lg"
                  >
                    <img src={icon} alt="" className="h-5 mb-2" />
                    <p className="text-gray-600 text-sm">{text}</p>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div>
                <h1 className="text-xl font-medium mb-3">Description</h1>
                <p className="text-gray-500">{car.description}</p>
              </div>

              {/* Features */}
              <div>
                <h1 className="text-xl font-medium mb-3">Features</h1>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    "360 Camera",
                    "Air Conditioning",
                    "Alloy Wheels",
                    "Bluetooth",
                    "Leather Seats",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center text-gray-500 text-sm"
                    >
                      <img
                        src={assets.check_icon}
                        className="h-4 mr-2"
                        alt="check"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: Booking Form */}
          <form className="bg-gray-50 p-6 rounded-xl shadow-md h-fit">
            <h2 className="text-lg font-semibold mb-4">Book This Car</h2>

            {/* Pick-up Date */}
            <div className="mb-4">
              <p className="text-gray-600 font-medium mb-1">Pick-up Date</p>
              <input
                type="date"
                className="w-full p-2 border rounded-lg text-gray-600"
                min={getTodayDate()}
                value={pickupDate}
                onChange={(e) => {
                  setPickupDate(e.target.value);
                  // Ensure return date is not before pickup
                  if (returnDate && e.target.value > returnDate) {
                    setReturnDate(e.target.value);
                  }
                }}
              />
            </div>

            {/* Return Date */}
            <div className="mb-4">
              <p className="text-gray-600 font-medium mb-1">Return Date</p>
              <input
                type="date"
                className="w-full p-2 border rounded-lg text-gray-600"
                min={pickupDate || getTodayDate()}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-white py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Proceed to Book
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default CarDetails;
