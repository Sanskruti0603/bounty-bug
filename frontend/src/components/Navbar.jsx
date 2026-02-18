import React from "react";
import { useDispatch } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { authSliceActions } from "../store/authSlice";

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    dispatch(authSliceActions.logout());
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-indigo-600 text-white px-8 py-4 shadow-md">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <h1
          onClick={() => navigate("/all-bugs")}
          className="text-2xl font-bold cursor-pointer"
        >
          BugBounty
        </h1>

        {/* Links */}
        <div className="flex gap-6 items-center">
          {token ? (
            <>
              <NavLink
                to="/all-bugs"
                className={({ isActive }) =>
                  isActive ? "font-bold underline" : ""
                }
              >
                All Bugs
              </NavLink>

              <NavLink
                to="/create-bug"
                className={({ isActive }) =>
                  isActive ? "font-bold underline" : ""
                }
              >
                Create Bug
              </NavLink>

              <NavLink
                to="/my-bugs"
                className={({ isActive }) =>
                  isActive ? "font-bold underline" : ""
                }
              >
                My Bugs
              </NavLink>

              <button
                onClick={handleLogout}
                className="bg-white text-indigo-600 px-4 py-1 rounded-lg font-semibold hover:bg-gray-100"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive ? "font-bold underline" : ""
                }
              >
                Login
              </NavLink>

              <NavLink
                to="/signup"
                className={({ isActive }) =>
                  isActive ? "font-bold underline" : ""
                }
              >
                Signup
              </NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
