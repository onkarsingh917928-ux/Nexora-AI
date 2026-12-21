
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useNavigate } from "react-router-dom";

import {
  signInWithPopup,
  getIdToken,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile,
  signOut
} from "firebase/auth";

import axios from "axios";
import { useDispatch } from "react-redux";

import {
  BsStars,
  BsGoogle,
  BsEye,
  BsEyeSlash
} from "react-icons/bs";

import { auth, provider } from "../firebase";
import { ServerUrl } from "../config";
import { setUserdata } from "../redux/userSlice";

const Auth = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setError("");
    setSuccess("");
  };

  // Send Firebase token to backend
  const authenticateWithBackend = async (user, name = "") => {
    const idToken = await getIdToken(user, true);

    const response = await axios.post(
      `${ServerUrl}/api/auth/google`,
      {
        idToken,
        name: name || user.displayName || ""
      },
      {
        withCredentials: true
      }
    );

    if (!response.data.success) {
      throw new Error(
        response.data.message || "Authentication failed."
      );
    }

    dispatch(setUserdata(response.data.user));
    navigate("/dashboard");
  };

  // Google Authentication
  const handleGoogleAuth = async () => {
    try {
      setGoogleLoading(true);
      setError("");
      setSuccess("");

      const result = await signInWithPopup(auth, provider);

      await authenticateWithBackend(result.user);

    } catch (err) {
      console.error("Google Authentication Error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Google authentication failed."
      );

    } finally {
      setGoogleLoading(false);
    }
  };

  // Email Login / Registration
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const email = formData.email.trim().toLowerCase();
      const password = formData.password;

      if (!email || !password) {
        setError("Please enter your email and password.");
        return;
      }

      if (!isLogin && !formData.name.trim()) {
        setError("Please enter your full name.");
        return;
      }

      if (!isLogin) {
        // Create Firebase account
        const result = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        // Save user's name in Firebase
        await updateProfile(result.user, {
          displayName: formData.name.trim()
        });

        // Send verification email
        await sendEmailVerification(result.user);

        // Sign out until email is verified
        await signOut(auth);

        setSuccess(
          "Account created! Please check your email and verify your account before logging in."
        );

        setIsLogin(true);

        setFormData({
          name: "",
          email,
          password: ""
        });

      } else {
        // Login with Firebase
        const result = await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

        // Check email verification
        if (!result.user.emailVerified) {
          await sendEmailVerification(result.user);
          await signOut(auth);

          setError(
            "Please verify your email first. A verification email has been sent again."
          );

          return;
        }

        // Authenticate with Express backend
        await authenticateWithBackend(result.user);
      }

    } catch (err) {
      console.error("Email Authentication Error:", err);

      const errorMessages = {
        "auth/email-already-in-use":
          "This email is already registered. Please login.",

        "auth/invalid-email":
          "Please enter a valid email address.",

        "auth/weak-password":
          "Please choose a stronger password.",

        "auth/invalid-credential":
          "Incorrect email or password.",

        "auth/user-not-found":
          "No account found with this email.",

        "auth/wrong-password":
          "Incorrect password.",

        "auth/too-many-requests":
          "Too many attempts. Please try again later.",

        "auth/network-request-failed":
          "Network error. Please check your internet connection."
      };

      setError(
        err.response?.data?.message ||
        errorMessages[err.code] ||
        err.message ||
        "Something went wrong. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  // Forgot Password
  const handleForgotPassword = async () => {
    try {
      setError("");
      setSuccess("");

      const email = formData.email.trim().toLowerCase();

      if (!email) {
        setError("Please enter your email address first.");
        return;
      }

      await sendPasswordResetEmail(auth, email);

      setSuccess(
        "Password reset email sent. Please check your inbox."
      );

    } catch (err) {
      console.error("Password Reset Error:", err);

      setError(
        err.code === "auth/user-not-found"
          ? "No account found with this email."
          : err.message || "Unable to send password reset email."
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#07110E] flex items-center justify-center px-5 py-12 relative overflow-hidden">

      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none">

        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, 40, 0]
          }}
          transition={{
            duration: 12,
            repeat: Infinity
          }}
          className="absolute -top-32 -left-32 w-96 h-96 bg-emerald-500/20 rounded-full blur-[110px]"
        />

        <motion.div
          animate={{
            x: [0, -50, 0],
            y: [0, -40, 0]
          }}
          transition={{
            duration: 15,
            repeat: Infinity
          }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-teal-400/20 rounded-full blur-[110px]"
        />

      </div>

      <div className="relative z-10 w-full max-w-md">

        {/* Nexora AI Logo */}
        <Link
          to="/"
          className="flex justify-center items-center gap-3 mb-8"
        >
          <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-emerald-600 text-white rounded-2xl shadow-lg shadow-emerald-500/20 flex items-center justify-center">
            <BsStars size={30} />
          </div>

          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Nexora <span className="text-emerald-400">AI</span>
            </h1>

            <p className="text-[10px] text-emerald-300/70 tracking-[3px] uppercase font-semibold">
              Career. Reimagined.
            </p>
          </div>
        </Link>

        {/* Auth Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#101C18]/95 backdrop-blur-xl border border-emerald-900/50 rounded-[28px] shadow-2xl shadow-black/30 p-7 sm:p-9"
        >

          {/* Heading */}
          <div className="text-center mb-7">

            <div className="flex justify-center mb-4">
              <div className="bg-emerald-500/10 text-emerald-400 p-3 rounded-2xl">
                <BsStars size={28} />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-white">
              {isLogin ? "Welcome Back!" : "Create Account"}
            </h2>

            <p className="text-gray-400 mt-2 text-sm">
              {isLogin
                ? "Continue your career preparation journey."
                : "Start building your future with Nexora AI."}
            </p>

          </div>

          {/* Login/Register Toggle */}
          <div className="grid grid-cols-2 bg-[#07110E] p-1.5 rounded-xl mb-7">

            <button
              type="button"
              onClick={() => {
                setIsLogin(true);
                setError("");
                setSuccess("");
              }}
              className={`py-3 rounded-lg font-semibold transition ${
                isLogin
                  ? "bg-emerald-500 text-[#07110E] shadow-md"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => {
                setIsLogin(false);
                setError("");
                setSuccess("");
              }}
              className={`py-3 rounded-lg font-semibold transition ${
                !isLogin
                  ? "bg-emerald-500 text-[#07110E] shadow-md"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Register
            </button>

          </div>

          {/* Form */}
          <AnimatePresence mode="wait">

            <motion.form
              key={isLogin ? "login" : "register"}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {!isLogin && (
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full bg-[#07110E] border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-3.5 outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/10 transition"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="w-full bg-[#07110E] border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-3.5 outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/10 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    minLength={6}
                    className="w-full bg-[#07110E] border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-3.5 pr-12 outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/10 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-400"
                  >
                    {showPassword ? <BsEyeSlash /> : <BsEye />}
                  </button>
                </div>
              </div>

              {isLogin && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-sm font-semibold text-emerald-400 hover:text-emerald-300"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-400 to-emerald-500 text-[#07110E] font-bold shadow-lg shadow-emerald-500/20 disabled:opacity-60 transition"
              >
                {loading
                  ? "Please wait..."
                  : isLogin
                    ? "Login to Your Account"
                    : "Create My Account"}
              </motion.button>

            </motion.form>

          </AnimatePresence>

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="mt-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm">
              {success}
            </div>
          )}

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gray-700" />
            <span className="text-sm text-gray-500">OR</span>
            <div className="flex-1 h-px bg-gray-700" />
          </div>

          {/* Google Authentication */}
          <button
            type="button"
            onClick={handleGoogleAuth}
            disabled={googleLoading || loading}
            className="w-full border border-gray-700 rounded-xl py-3.5 flex justify-center items-center gap-3 font-semibold text-gray-200 hover:bg-white/5 transition disabled:opacity-60"
          >
            <BsGoogle className="text-red-400 text-xl" />

            {googleLoading
              ? "Connecting..."
              : "Continue with Google"}
          </button>

          {/* Bottom Toggle */}
          <p className="text-center text-sm text-gray-400 mt-7">
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
                setSuccess("");
              }}
              className="ml-1 text-emerald-400 font-bold hover:underline"
            >
              {isLogin ? "Register" : "Login"}
            </button>
          </p>

        </motion.div>

        <p className="text-center text-xs text-gray-500 mt-6">
          © 2026 Nexora AI. All rights reserved.
        </p>

      </div>
    </div>
  );
};

export default Auth;
