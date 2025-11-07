
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router";
import "../../index.css";
import Swal from "sweetalert2";

const AddCoffe = () => {
  const handleAddCoffee = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const price = e.target.price.value;
    const chef = e.target.chef.value;
    const photo = e.target.photo.value;
    const supplier = e.target.supplier.value;
    const taste = e.target.taste.value;
    const category = e.target.category.value;
    const details = e.target.details.value;
    const newProduct = {
      name,
      price,
      chef,
      supplier,
      taste,
      category,
      details,
      photo,
    };

    fetch("http://localhost:3000/coffes", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newProduct),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId)
          Swal.fire({
            position: "center",
            icon: "success",
            title: "Your Coffee has been added!",
            showConfirmButton: false,
            timer: 1500,
          });
        e.target.reset();
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#f5f2f0]">
      <div className="bg-white shadow-2xl rounded-3xl p-10 w-[450px]">
        {/* Back Button */}
        <Link
          to="/"
          className="flex items-center gap-2 text-[#6B4226] font-semibold mb-5 hover:text-[#8B5A2B] rancho-regular text-xl"
        >
          <FaArrowLeft /> Back to Home
        </Link>

        <h2 className="text-3xl font-bold text-center text-[#6B4226] mb-6">
          Add New Coffee
        </h2>

        <form onSubmit={handleAddCoffee} className="space-y-5">
          <div>
            <label className="block text-[#6B4226] font-semibold mb-1">
              Coffee Name
            </label>
            <input
              type="text"
              name="name"
              required
              placeholder="Enter coffee name"
              className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226]"
            />
          </div>
          <div>
            <label className="block text-[#6B4226] font-semibold mb-1">
              Price
            </label>
            <input
              type="number"
              name="price"
              required
              placeholder="Enter price"
              className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226]"
            />
          </div>

          <div>
            <label className="block text-[#6B4226] font-semibold mb-1">
              Photo URL
            </label>
            <input
              type="text"
              name="photo"
              required
              placeholder="Enter Phot URL"
              className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226]"
            />
          </div>
          <div>
            <label className="block text-[#6B4226] font-semibold mb-1">
              Chef
            </label>
            <input
              type="text"
              name="chef"
              required
              placeholder="Enter chef's name"
              className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226]"
            />
          </div>

          <div>
            <label className="block text-[#6B4226] font-semibold mb-1">
              Supplier
            </label>
            <input
              type="text"
              required
              name="supplier"
              placeholder="Enter supplier name"
              className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226]"
            />
          </div>

          <div>
            <label className="block text-[#6B4226] font-semibold mb-1">
              Taste
            </label>
            <input
              type="text"
              required
              name="taste"
              placeholder="Enter taste description"
              className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226]"
            />
          </div>

          <div>
            <label className="block text-[#6B4226] font-semibold mb-1">
              Category
            </label>
            <input
              type="text"
              required
              name="category"
              placeholder="Enter category"
              className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226]"
            />
          </div>

          <div>
            <label className="block text-[#6B4226] font-semibold mb-1">
              Details
            </label>
            <textarea
              placeholder="Enter coffee details"
              name="details"
              required
              className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226] resize-none"
              rows="4"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-[#6B4226] hover:bg-[#8B5A2B] text-white font-semibold py-3 rounded-xl transition-all"
          >
            Add Coffee
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddCoffe;
