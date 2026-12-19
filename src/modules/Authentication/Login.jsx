
import {
  ArrowLeft,
  Loader2,
  Mail,
  Wrench,
  Lock,
} from "lucide-react";

import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

import { ROUTES } from "../../config/contants";
import LottieAnimation from "../../Components/LottieAnimation";
import { useLoginMutation } from "../../redux/auth/auth.api";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();

  const [login, { isLoading }] = useLoginMutation();

  

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Get form data
    const formData = new FormData(e.currentTarget);

    const data = {
      email: formData.get("email").trim(),
      password: formData.get("password"),
    };

  
    
    // Basic validation
    if (!data.email || !data.password) {
      toast.error("Please enter your email and password");
      return;
    }

    try {
      const res = await login(data).unwrap();
    console.log(res);

      if (res.success) {
        toast.success("Logged in successfully");
        navigate("/");
      }
    } catch (err) {
      console.error("Login error:", err);

      const message = err?.data?.message;

      if (message === "Password does not match") {
        toast.error("Invalid credentials");
      } else if (message === "User is not verified") {
        toast.error("Your account is not verified");

        navigate("/verify", {
          state: data.email,
        });
      } else {
        toast.error(message || "Login failed. Please try again.");
      }
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* Left side: Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary items-center justify-center p-12">
        <div className="text-center">

          <Link
            to={ROUTES.LANDING}
            className="inline-flex items-center gap-2 mb-8"
          >
            <div className="w-10 h-10 rounded-xl bg-primary-content flex items-center justify-center">
              <Wrench className="w-5 h-5 text-primary" />
            </div>

            <span className="font-bold text-2xl text-primary-content">
              FixMyCampus
            </span>
          </Link>

          <LottieAnimation
            name="login"
            className="w-80 h-80 mx-auto"
          />

          <h2 className="text-xl font-semibold text-primary-content mt-4">
            Report. Track. Resolve.
          </h2>

          <p className="text-primary-content/70 mt-2 max-w-sm mx-auto">
            Centralized campus complaint management for students, admins,
            and maintenance staff.
          </p>

        </div>
      </div>

      {/* Right side: Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-base-100">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-md"
        >

          {/* Back to Home */}
          <Link
            to={ROUTES.LANDING}
            className="btn btn-ghost btn-sm gap-1 mb-6 -ml-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>

          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Wrench className="w-5 h-5 text-primary-content" />
            </div>

            <span className="font-bold text-2xl">
              FixMyCampus
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-2xl font-bold">
            Welcome back
          </h1>

          <p className="text-base-content/60 mt-1">
            Log in to access your dashboard.
          </p>

          {/* Login Form */}
          <form
            onSubmit={handleSubmit}
            className="mt-6 space-y-5"
          >

            {/* Email */}
            <div className="form-control">

              <label
                htmlFor="email"
                className="label"
              >
                <span className="label-text font-medium">
                  Email
                </span>
              </label>

              <div className="relative">

                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/40 pointer-events-none" />

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@fmc.edu"
                  className="input input-bordered w-full pl-10"
                  autoComplete="email"
                  required
                />

              </div>
            </div>

            {/* Password */}
            <div className="form-control">

              <label
                htmlFor="password"
                className="label"
              >
                <span className="label-text font-medium">
                  Password
                </span>
              </label>

              <div className="relative">

                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/40 pointer-events-none" />

                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  className="input input-bordered w-full pl-10"
                  autoComplete="current-password"
                  required
                />

              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-primary w-full gap-2"
            >

              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Logging in...
                </>
              ) : (
                "Login"
              )}

            </button>

          </form>

          {/* Register Link */}
          <p className="text-center text-sm text-base-content/60 mt-6">
            Don't have an account?{" "}
            <Link
              to={ROUTES.REGISTER}
              className="text-primary font-semibold hover:underline"
            >
              Create account
            </Link>
          </p>

        </motion.div>
      </div>
    </div>
  );
};

export default Login;
