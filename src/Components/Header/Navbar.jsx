import React, { useContext } from "react";
import "../../index.css";
import "./navbar.css";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import { FaSignOutAlt } from "react-icons/fa";


const Navbar = () => {
  const {user, signOutUser} = useContext(AuthContext);
  const navigate = useNavigate()
  const handleSignOut = (e) => {
    signOutUser().then(res => {
      console.log(res);
      navigate("/register")
    })
    .catch(err => {
      console.log(err);
    })
  }
  return (
      <div className=" nav-bg navbar shadow-sm">
      <div className="navbar-start"></div>
      <div className="navbar-center"></div>
      <div className="navbar-end">
        <div className="bg-secondary text-primary py-2.5 px-3 text-xl font-semibold rounded-2xl">
          {user ? <button className="flex items-center gap-2.5" onClick={handleSignOut}>Sign Out<FaSignOutAlt></FaSignOutAlt></button> : 
          <Link to="/register"><button>Register Now</button></Link>
          }
        </div>
      </div>
    </div>
  );
};

export default Navbar;
