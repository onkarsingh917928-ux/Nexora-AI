
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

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

import {
  FaGoogle,
  FaEye,
  FaEyeSlash,
  FaEnvelope,
  FaLock,
  FaUser,
  FaArrowRight,
  FaRobot
} from "react-icons/fa";

import { auth, provider } from "../firebase";
import { ServerUrl } from "../config";
import { setUserdata } from "../redux/userSlice";

const Auth = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const resetMessages = () => {
    setError("");
    setSuccess("");
  };

  const getFirebaseError = (error) => {
    const code = error?.code;

    const errors = {
      "auth/invalid-email": "Please enter a valid email address.",
      "auth/user-not-found": "No account found with this email.",
      "auth/wrong-password": "Incorrect password.",
      "auth/invalid-credential": "Invalid email or password.",
      "auth/email-already-in-use": "This email is already registered.",
      "auth/weak-password": "Password should be at least 6 characters.",
      "auth/popup-closed-by-user": "Google login popup was closed.",
      "auth/popup-blocked": "Popup blocked by browser. Please allow popups.",
      "auth/network-request-failed": "Network error. Please try again.",
      "auth/too-many-requests": "Too many attempts. Try again later."
    };

    return errors[code] || error.message || "Something went wrong.";
  };

  // Backend authentication
  const authenticateWithBackend = async (user, userName = "") => {
    const idToken = await getIdToken(user, true);

    console.log("Firebase ID Token Generated");

    const response = await axios.post(
      `${ServerUrl}/api/auth/google`,
      {
        idToken,
        name: userName || user.displayName || ""
      },
      {
        withCredentials: true
      }
    );

    console.log("Backend Auth Status:", response.status);

    if (!response.data.success) {
      throw new Error(
        response.data.message || "Backend authentication failed."
      );
    }

    dispatch(setUserdata(response.data.user));

    navigate("/dashboard");
  };

  // Google login
  const handleGoogleLogin = async () => {
    resetMessages();
    setLoading(true);

    try {
      const result = await signInWithPopup(auth, provider);

      console.log("Google Firebase Login Successful");

      await authenticateWithBackend(result.user);

    } catch (err) {
      console.error("Google Login Error:", err);

      setError(
        err.response?.data?.message || getFirebaseError(err)
      );
    } finally {
      setLoading(false);
    }
  };

  // Email registration
  const handleRegister = async (e) => {
    e.preventDefault();

    resetMessages();

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await updateProfile(result.user, {
        displayName: name
      });

      await sendEmailVerification(result.user);

      await signOut(auth);

      setSuccess(
        "Verification email sent. Please verify your email and then login."
      );

      setIsLogin(true);
      setPassword("");

    } catch (err) {
      console.error("Registration Error:", err);
      setError(getFirebaseError(err));
    } finally {
      setLoading(false);
    }
  };

  // Email login
  const handleLogin = async (e) => {
    e.preventDefault();

    resetMessages();
    setLoading(true);

    try {
      const result = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      if (!result.user.emailVerified) {
        await sendEmailVerification(result.user);
        await signOut(auth);

        setError(
          "Please verify your email first. A new verification email has been sent."
        );

        return;
      }

      await authenticateWithBackend(result.user);

    } catch (err) {
      console.error("Login Error:", err);

      setError(
        err.response?.data?.message || getFirebaseError(err)
      );
    } finally {
      setLoading(false);
    }
  };

  // Forgot password
  const handleForgotPassword = async () => {
    resetMessages();

    if (!email.trim()) {
      setError("Please enter your email address first.");
      return;
    }

    setLoading(true);

    try {
      await sendPasswordResetEmail(auth, email);

      setSuccess("Password reset link sent to your email.");

    } catch (err) {
      setError(getFirebaseError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    if (isLogin) {
      handleLogin(e);
    } else {
      handleRegister(e);
    }
  };

  return (
    <div className="min-h-screen bg-[#07110e] text-white flex items-center justify-center px-4 py-10 relative overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] -top-20 -left-20" />
        <div className="absolute w-96 h-96 bg-green-500/10 rounded-full blur-[120px] -bottom-20 -right-20" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md"
      >

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-400/20 mb-4">
            <FaRobot className="text-3xl text-emerald-400" />
          </div>

          <h1 className="text-3xl font-bold tracking-tight">
            Nexora <span className="text-emerald-400">AI</span>
          </h1>

          <p className="text-gray-400 mt-2 text-sm">
            Your AI-powered placement preparation partner.
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-[#101d18] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl">

          <div className="mb-7">
            <h2 className="text-2xl font-bold">
              {isLogin ? "Welcome Back!" : "Create Account"}
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              {isLogin
                ? "Login to continue your learning journey."
                : "Create your account and start preparing."}
            </p>
          </div>

          {/* Login/Register Switch */}
          <div className="grid grid-cols-2 bg-black/30 rounded-xl p-1 mb-6">
            <button
              type="button"
              onClick={() => {
                setIsLogin(true);
                resetMessages();
              }}
              className={`py-2.5 rounded-lg text-sm font-semibold transition ${
                isLogin
                  ? "bg-emerald-500 text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => {
                setIsLogin(false);
                resetMessages();
              }}
              className={`py-2.5 rounded-lg text-sm font-semibold transition ${
                !isLogin
                  ? "bg-emerald-500 text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Register
            </button>
          </div>

          {/* Messages */}
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm"
              >
                {error}
              </motion.div>
            )}

            {success && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm"
              >
                {success}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {!isLogin && (
              <div>
                <label className="text-sm text-gray-300 mb-2 block">
                  Full Name
                </label>

                <div className="relative">
                  <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                    className="w-full bg-black/30 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 outline-none focus:border-emerald-400 transition text-sm"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="text-sm text-gray-300 mb-2 block">
                Email Address
              </label>

              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-black/30 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 outline-none focus:border-emerald-400 transition text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-300 mb-2 block">
                Password
              </label>

              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full bg-black/30 border border-white/10 rounded-xl py-3.5 pl-11 pr-12 outline-none focus:border-emerald-400 transition text-sm"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-400"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {isLogin && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  disabled={loading}
                  className="text-sm text-emerald-400 hover:text-emerald-300"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-black font-bold py-3.5 rounded-xl transition shadow-lg shadow-emerald-500/10"
            >
              {loading
                ? "Please wait..."
                : isLogin
                  ? "Login to Account"
                  : "Create Account"}

              {!loading && <FaArrowRight />}
            </button>

          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-gray-500 text-xs">OR CONTINUE WITH</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Google Login */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 py-3.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 disabled:opacity-60 transition font-semibold text-sm"
          >
            <FaGoogle className="text-lg" />
            Continue with Google
          </button>

        </div>

        <p className="text-center text-gray-500 text-xs mt-6">
          By continuing, you agree to Nexora AI's Terms of Service and Privacy Policy.
        </p>

      </motion.div>
    </div>
  );
};

export default Auth;
