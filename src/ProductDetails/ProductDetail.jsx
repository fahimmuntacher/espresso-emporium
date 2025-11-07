import React, { useEffect, useState } from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import { Link, useParams } from 'react-router'; 
import "../index.css"

const ProductDetail = () => {
  const { id } = useParams();
  const [coffee, setCoffee] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/coffes/${id}`)
      .then(res => res.json())
      .then(data => setCoffee(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!coffee) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-ball loading-xl"></span>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#f5f2f0] p-4">
      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-4xl">
        {/* Back Button */}
        <Link
          to="/"
          className="flex items-center gap-2 text-[#6B4226] font-semibold mb-5 hover:text-[#8B5A2B] text-2xl rancho-regular"
        >
          <FaArrowLeft /> Back to Home
        </Link>

        <h2 className="text-4xl font-bold text-[#6B4226] mb-6 text-center">
          {coffee.name}
        </h2>

        <div className="flex flex-col justify-center items-center md:flex-row gap-10">
          {/* Coffee Image */}
          <div className="h-64 bg-[#e0d7d0] rounded-2xl flex items-center justify-center overflow-hidden">
            <img
              src={coffee.photo}
              alt={coffee.name}
              className="object-fit w-full h-full rounded-2xl"
            />
          </div>

          {/* Coffee Details */}
          <div className="md:w-1/2 space-y-4 text-[#6B4226] text-xl">
            <p><span className="font-semibold">Price:</span> ${coffee.price}</p>
            <p><span className="font-semibold">Chef:</span> {coffee.chef}</p>
            <p><span className="font-semibold">Supplier:</span> {coffee.supplier}</p>
            <p><span className="font-semibold">Taste:</span> {coffee.taste}</p>
            <p><span className="font-semibold">Category:</span> {coffee.category}</p>
            <p><span className="font-semibold">Details:</span> {coffee.details}</p>
          </div>
        </div>

        <div className="text-center mt-10">
          <button className="bg-[#6B4226] hover:bg-[#8B5A2B] text-white font-semibold py-3 px-6 rounded-xl transition-all">
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
