import React, { useContext } from "react";
import { FaGoogle } from "react-icons/fa";
import { AuthContext } from "../../Context/AuthContext";
import { Link, useNavigate } from "react-router";
import { FaLeftLong } from "react-icons/fa6";
import "../../index.css"

const Register = () => {
  const { signWithGoogle } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleGoogleLogin = (e) => {
    e.preventDefault();
    signWithGoogle()
      .then((res) => {
        console.log(res);
        navigate("/");
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <div className="bg-linear-to-br from-[#F4E1D2] to-[#EAD2AC] ">
        <div className="pl-10 pt-5">
         <Link to="/"> <h1 className="text-3xl flex items-center gap-2.5 rancho-regular"><FaLeftLong></FaLeftLong>Back to Home</h1></Link>
        </div>
      <div className="flex justify-center items-center min-h-screen">
        
        <div className="bg-white rounded-3xl shadow-2xl p-10 w-[400px]">
          <h2 className="text-4xl font-bold text-center text-[#6B4226] mb-6">
            Create Account
          </h2>
          <form className="space-y-5">
            <div>
              <label className="block text-[#6B4226] font-semibold mb-1">
                Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226]"
              />
            </div>
            <div>
              <label className="block text-[#6B4226] font-semibold mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226]"
              />
            </div>
            <div>
              <label className="block text-[#6B4226] font-semibold mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226]"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#6B4226] hover:bg-[#8B5A2B] text-white font-semibold py-3 rounded-xl transition-all"
            >
              Register
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <hr className="flex-grow border-[#d4b5a1]" />
            <p className="text-[#6B4226] font-medium">or</p>
            <hr className="flex-grow border-[#d4b5a1]" />
          </div>

          <button
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 border border-[#d4b5a1] hover:bg-[#f7ede2] text-[#6B4226] font-semibold py-3 rounded-xl transition-all"
          >
            <FaGoogle className="text-red-500 text-xl" /> Sign up with Google
          </button>

          <p className="text-center text-sm text-[#6B4226] mt-6">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-[#8B5A2B] font-semibold hover:underline"
            >
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
