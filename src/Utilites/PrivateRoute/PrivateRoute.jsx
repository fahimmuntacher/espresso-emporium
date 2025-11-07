import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { Navigate, useLocation } from "react-router";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return <span className="loading loading-ball loading-xl"></span>;
  }

  if (user) {
    return children;
  }

  // Redirect to register with "from" state
  return <Navigate to="/register" state={{ from: location }} replace />;
};

export default PrivateRoute;
