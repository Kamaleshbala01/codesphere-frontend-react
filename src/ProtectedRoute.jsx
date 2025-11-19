import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux"; // or however you store auth

export default function ProtectedRoute({ children }) {
  const isLoggedIn = useSelector((state) => state.user.isLogin); 
  const location = useLocation();

  if (!isLoggedIn) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }
  return children;
}
