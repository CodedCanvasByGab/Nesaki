// frontend/src/pages/Login.jsx

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const LoginPage = () => {
  const { user } = useAuth();

  if (user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="text-center mt-20 p-6 bg-gray-50 max-w-md mx-auto rounded-lg shadow-md">
      <h1 className="text-xl font-bold text-black mb-4">
        Admin/User Login Page
      </h1>
      <p className="text-sm text-gray-700">
        The login form is built into the **Navbar** (via the user icon
        dropdown).
      </p>
      <p className="text-sm text-gray-700 mt-2">
        This page acts as a placeholder for the `/login` route.
      </p>
    </div>
  );
};

export default LoginPage;
