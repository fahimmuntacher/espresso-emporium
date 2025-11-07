import React from 'react';
import { FaGoogle } from 'react-icons/fa';

const Login = () => {
    return (
        <div  className="flex justify-center items-center min-h-screen bg-linear-to-br from-[#F4E1D2] to-[#EAD2AC]">
            <div className="bg-white rounded-3xl shadow-2xl p-10 w-[400px]">
                    <h2 className="text-4xl font-bold text-center text-[#6B4226] mb-6">Login Now</h2>
                    <form className="space-y-5">
                      <div>
                        <label className="block text-[#6B4226] font-semibold mb-1">Email</label>
                        <input
                          type="email"
                          placeholder="Enter your email"
                          className="w-full border border-[#d4b5a1] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6B4226]"
                        />
                      </div>
                      <div>
                        <label className="block text-[#6B4226] font-semibold mb-1">Password</label>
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
                       Login
                      </button>
                    </form>
            
                    <div className="flex items-center gap-3 my-5">
                      <hr className="grow border-[#d4b5a1]" />
                      <p className="text-[#6B4226] font-medium">or</p>
                      <hr className="grow border-[#d4b5a1]" />
                    </div>
            
                    <button
                      className="w-full flex items-center justify-center gap-3 border border-[#d4b5a1] hover:bg-[#f7ede2] text-[#6B4226] font-semibold py-3 rounded-xl transition-all"
                    >
                      <FaGoogle className="text-red-500 text-xl" /> Sign in with Google
                    </button>
            
                    <p className="text-center text-sm text-[#6B4226] mt-6">
                      Already have an account?{" "}
                      <a href="/register" className="text-[#8B5A2B] font-semibold hover:underline">
                        Register
                      </a>
                    </p>
                  </div>
        </div>
    );
};

export default Login;