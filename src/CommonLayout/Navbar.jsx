
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  useGetMeQuery,
  useLogoutMutation,
  authApi,
} from "../redux/auth/auth.api";

import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";

import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";

import { ROLES, ROUTES } from "../config/contants";

import {
  ChevronDown,
  HardHat,
  LayoutDashboard,
  LogOut,
  User,
  Wrench,
} from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const menuRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Get current logged-in user
  const {
    data: response,
    isLoading,
  } = useGetMeQuery();

  const user = response?.data ?? null;

  // Check user role
  const isAdmin =
    String(user?.role).toUpperCase() ===
    String(ROLES.ADMIN).toUpperCase();

  // Logout mutation
  const [logout, { isLoading: loggingOut }] =
    useLogoutMutation();

  // Dashboard path
  const dashboardPath = user?.role
    ? `/${user.role.toLowerCase()}`
    : "/";

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

 

  // Logout
  const handleLogout = async () => {
    try {
      await logout().unwrap();

      dispatch(authApi.util.resetApiState());

      setMenuOpen(false);

      toast.success("Logout successful!");

      navigate("/users/auth/login", {
        replace: true,
      });
    } catch (error) {
      toast.error(
        error?.data?.message || "Logout failed!"
      );
    }
  };

  // Navigation item component
  const menuItemClass = (path) =>
    `flex items-center gap-3 px-4 py-2.5 text-sm
    hover:bg-base-200 transition-colors ${
      location.pathname === path
        ? "text-primary font-semibold bg-base-200"
        : ""
    }`;

  return (
    <div className="navbar bg-base-100 shadow-sm sticky top-0 z-50 px-4 lg:px-8">

      {/* Logo */}
      <div className="navbar-start">
        <Link
          to="/"
          className="flex items-center gap-2 btn btn-ghost px-2"
        >
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
            <Wrench className="w-5 h-5 text-primary-content" />
          </div>

          <span className="font-bold text-lg tracking-tight">
            FixMyCampus
          </span>
        </Link>
      </div>

      {/* Navbar Right */}
      <div className="navbar-end gap-2">

        {isLoading ? (
          <span className="loading loading-spinner loading-sm" />
        ) : user ? (
          <>
            {/* Admin Dropdown */}
            {isAdmin && (
              <div
                className="relative"
                ref={menuRef}
              >
                <button
                  type="button"
                  onClick={() =>
                    setMenuOpen((prev) => !prev)
                  }
                  className="btn btn-ghost btn-sm gap-2"
                  aria-haspopup="true"
                  aria-expanded={menuOpen}
                >
                  View As

                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      menuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {menuOpen && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        y: -10,
                        scale: 0.95,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        y: -10,
                        scale: 0.95,
                      }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-56 bg-base-100 rounded-xl shadow-xl border border-base-300 py-2 z-[100]"
                    >
                      {/* Admin Dashboard */}
                      <Link
                        to={ROUTES.ADMIN}
                        className={menuItemClass(ROUTES.ADMIN)}
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        Admin Dashboard
                      </Link>

                      {/* Manage Staff */}
                      <Link
                        to={"/users/create-staff"}
                        className={menuItemClass(
                         "/users/create-staff"
                        )}
                      >
                        <HardHat className="w-4 h-4" />
                        Manage Staff
                      </Link>

                      {/* Manage Students */}
                      <Link
                        to={"/users/create-student"}
                        className={menuItemClass(
                         "/users/create-student"
                        )}
                      >
                        <HardHat className="w-4 h-4" />
                        Manage Students
                      </Link>

                      <div className="divider my-1" />

                      {/* Student View */}
                      <Link
                        to={ROUTES.STUDENT}
                        className={menuItemClass(ROUTES.STUDENT)}
                      >
                        <User className="w-4 h-4" />
                        Student View
                      </Link>

                      {/* Staff View */}
                      <Link
                        to={ROUTES.STAFF}
                        className={menuItemClass(ROUTES.STAFF)}
                      >
                        <HardHat className="w-4 h-4" />
                        Staff View
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* User Information */}
            <div className="hidden sm:flex items-center gap-2 px-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="w-4 h-4 text-primary" />
              </div>

              <div className="text-sm leading-tight">
                <p className="font-semibold">
                  {user.name || user.username || "User"}
                </p>

                <p className="text-xs text-base-content/60 capitalize">
                  {user.role}
                </p>
              </div>
            </div>

            {/* Dashboard for non-admin */}
            {!isAdmin && (
              <Link
                to={dashboardPath}
                className="btn btn-ghost btn-sm gap-1"
              >
                <LayoutDashboard className="w-4 h-4" />

                <span className="hidden sm:inline">
                  Dashboard
                </span>
              </Link>
            )}

            {/* Logout */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              disabled={loggingOut}
              className="btn btn-ghost btn-sm gap-1 text-error"
            >
              {loggingOut ? (
                <span className="loading loading-spinner loading-xs" />
              ) : (
                <LogOut className="w-4 h-4" />
              )}

              <span className="hidden sm:inline">
                {loggingOut ? "Logging out..." : "Logout"}
              </span>
            </motion.button>
          </>
        ) : (
          <Link
            to={"/users/auth/login"}
            className="btn btn-primary btn-sm"
          >
            Login
          </Link>
        )}
      </div>
    </div>
  );
}
