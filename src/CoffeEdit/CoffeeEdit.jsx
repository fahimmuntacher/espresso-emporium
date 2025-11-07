import { useEffect, useState } from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import { Link, useParams } from 'react-router';
import "../index.css"
import Swal from 'sweetalert2';

const CoffeeEdit = () => {
    const [coffee, setCoffee] = useState({});
    const {id} = useParams();
   useEffect(() => {
     fetch(`http://localhost:3000/coffes/${id}`)
    .then(res => res.json())
    .then(data => setCoffee(data))
   }, [id])

    const handleCoffeeUpdate = e => {
        e.preventDefault();
        const name = e.target.name.value;
        const price = e.target.price.value;
        const chef = e.target.chef.value;
        const supplier = e.target.supplier.value;
        const taste = e.target.taste.value;
        const category = e.target.category.value;
        const details = e.target.details.value;
        const updateCoffee = {
            name,
            price,
            chef,
            supplier,
            taste,
            category,
            details,
        }
        console.log(updateCoffee);
        fetch(`http://localhost:3000/coffes/${id}`, {
            method: "PATCH",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updateCoffee)
        })
        .then(res => res.json())
        .then(data => {
            if(data.modifiedCount > 0){
                e.target.reset(); 
                Swal.fire({
                            position: "center",
                            icon: "success",
                            title: "Your Coffee updated successfully!",
                            showConfirmButton: false,
                            timer: 1500,
                          });    
                      
            }
        })

    }
  return (
    <div className="flex justify-center items-center min-h-screen bg-[#f5f2f0] p-4">
      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-4xl">
        {/* Back Button */}
        <Link
          to="/"
          className="flex items-center gap-2 text-[#6B4226] font-semibold mb-5 hover:text-[#8B5A2B] rancho-regular text-2xl"
        >
          <FaArrowLeft /> Back to Home
        </Link>

        <h2 className="text-3xl font-bold text-center text-[#6B4226] mb-6">
          Edit Coffee
        </h2>

        <form onSubmit={handleCoffeeUpdate} className="space-y-5">
          {/* Coffee Name */}
          <div>
            <label className="block text-[#6B4226] font-semibold mb-1">Coffee Name</label>
            <input
              type="text"
              name='name'
              defaultValue={coffee.name}
              className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226]"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-[#6B4226] font-semibold mb-1">Price</label>
            <input
              type="number"
              name='price'
              defaultValue={coffee.price}
              className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226]"
            />
          </div>

          {/* Chef */}
          <div>
            <label className="block text-[#6B4226] font-semibold mb-1">Chef</label>
            <input
              type="text"
              name='chef'
              defaultValue={coffee.chef}
              className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226]"
            />
          </div>

          {/* Supplier */}
          <div>
            <label className="block text-[#6B4226] font-semibold mb-1">Supplier</label>
            <input
              type="text"
              name='supplier'
              defaultValue={coffee.supplier}
              className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226]"
            />
          </div>

          {/* Taste */}
          <div>
            <label className="block text-[#6B4226] font-semibold mb-1">Taste</label>
            <input
              type="text"
              name='taste'
             defaultValue={coffee.taste}
              className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226]"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-[#6B4226] font-semibold mb-1">Category</label>
            <input
              type="text"
              name='category'
              defaultValue={coffee.category}
              className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226]"
            />
          </div>

          {/* Details */}
          <div>
            <label className="block text-[#6B4226] font-semibold mb-1">Details</label>
            <textarea
              placeholder="Espresso with hot water"
              required
              name='details'
              className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226] resize-none"
              rows="4"
            ></textarea>
          </div>

          {/* Photo URL */}
          <div>
            <label className="block text-[#6B4226] font-semibold mb-1">Photo URL</label>
            <input
              type="text"
              defaultValue={coffee.photo}
              className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226]"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#6B4226] hover:bg-[#8B5A2B] text-white font-semibold py-3 rounded-xl transition-all"
          >
            Update Coffee
          </button>
        </form>
      </div>
    </div>
  );
};

export default CoffeeEdit;
