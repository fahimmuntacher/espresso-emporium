import { useEffect, useState } from "react";
import "../../../index.css";
import { FaCoffee, FaEye, FaPen } from "react-icons/fa";

import { MdDelete } from "react-icons/md";
import { Link } from "react-router";

const Products = ({ coffeesPromis }) => {
  const [coffeeCollection, setCoffeeCollection] = useState([]);
  console.log(coffeeCollection);
  useEffect(() => {
    coffeesPromis
      .then((data) => setCoffeeCollection(data))
      .catch((err) => {
        console.log(err);
      });
  }, [coffeesPromis]);

  return (
    <div className="max-w-7xl mx-auto mt-20">
      <h1 className="text-center text-5xl text-primary">
        Our Popular Products
      </h1>
      <div className="flex justify-center mt-4.5">
        <Link to="/add-coffee"><button className="flex items-center gap-2.5 text-2xl bg-secondary text-primary rancho-regular font-semibold py-4 px-3.5 rounded-2xl">
          Add Coffe <FaCoffee></FaCoffee>{" "}
        </button></Link>
      </div>

      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {coffeeCollection.map((coffee) => (
            <div
              key={coffee._id}
              className="border p-5 rounded-lg flex items-center gap-5 bg-[#F5F4F1]"
            >
              {/* image */}
              <div>
                <img src={coffee.photo} alt="" />
              </div>
              {/* coffe content */}
              <div className="space-y-1.5">
                <h2 className="text-2xl font-semibold">{coffee.name}</h2>
                <p>{coffee.Details}</p>
                <p>
                  <strong>Chef:</strong> {coffee.chef}
                </p>
                <p>
                  <strong>Taste:</strong> {coffee.taste}
                </p>
                <p>
                  <strong>Price:</strong> {coffee.price} Taka
                </p>
              </div>

              {/* coffee function */}
              <div className="flex flex-col gap-2.5">
                <Link to={`/coffee-detail/${coffee._id}`}><button className="bg-[#D2B48C] py-2.5 px-3.5 text-xl text-white rounded-xl cursor-pointer">
                  <FaEye></FaEye>
                </button></Link>
                <Link to={`/coffee-edit/${coffee._id}`}>
                <button className="bg-black py-2 px-3.5 text-xl text-white rounded-xl cursor-pointer">
                  <FaPen></FaPen>
                </button></Link>
                <button className="bg-red-500 py-2 px-3.5 text-xl text-white rounded-xl cursor-pointer">
                  <MdDelete></MdDelete>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
