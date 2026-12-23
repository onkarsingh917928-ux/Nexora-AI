
import React, { useState, useCallback } from "react";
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
  FaCheckCircle,
  FaGraduationCap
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

  const resetMessages = useCallback(() => {
    setError("");
    setSuccess("");
  }, []);

  // Firebase error messages
  const getFirebaseError = (err) => {
    const errors = {
      "auth/invalid-email": "Please enter a valid email address.",
      "auth/user-not-found": "No account found with this email.",
      "auth/wrong-password": "Incorrect password.",
      "auth/invalid-credential": "Invalid email or password.",
      "auth/email-already-in-use": "This email is already registered.",
      "auth/weak-password": "Password should be at least 6 characters.",
      "auth/popup-closed-by-user": "Google login popup was closed.",
      "auth/popup-blocked": "Popup blocked. Please allow popups.",
      "auth/network-request-failed": "Network error. Please try again.",
      "auth/too-many-requests": "Too many attempts. Try again later.",
      "auth/user-disabled": "This account has been disabled."
    };

    return errors[err?.code] || err?.message || "Something went wrong.";
  };

  // Backend authentication
  const authenticateWithBackend = async (user, userName = "") => {
    const idToken = await getIdToken(user);

    const response = await axios.post(
      `${ServerUrl}/api/auth/google`,
      {
        idToken,
        name: userName || user.displayName || ""
      },
      {
        withCredentials: true,
        timeout: 20000
      }
    );

    if (!response.data.success) {
      throw new Error(
        response.data.message || "Backend authentication failed."
      );
    }

    dispatch(setUserdata(response.data.user));

    navigate("/dashboard", { replace: true });
  };

  // Google login
  const handleGoogleLogin = async () => {
    if (loading) return;

    resetMessages();
    setLoading(true);

    try {
      const result = await signInWithPopup(auth, provider);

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

    if (loading) return;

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
        email.trim(),
        password
      );

      await updateProfile(result.user, {
        displayName: name.trim()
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

    if (loading) return;

    resetMessages();
    setLoading(true);

    try {
      const result = await signInWithEmailAndPassword(
        auth,
        email.trim(),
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
    if (loading) return;

    resetMessages();

    if (!email.trim()) {
      setError("Please enter your email address first.");
      return;
    }

    setLoading(true);

    try {
      await sendPasswordResetEmail(auth, email.trim());

      setSuccess("Password reset link sent to your email.");
    } catch (err) {
      console.error("Password Reset Error:", err);
      setError(getFirebaseError(err));
    } finally {
      setLoading(false);
    }
  };

  // Form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (isLogin) {
      await handleLogin(e);
    } else {
      await handleRegister(e);
    }
  };

  const features = [
    "AI-powered mock interviews",
    "Smart resume analysis",
    "Daily coding challenges",
    "Personalized performance insights"
  ];

  return (
    <div className="min-h-screen bg-[#071a13] text-slate-900 flex items-center justify-center p-3 sm:p-6 lg:p-10 relative overflow-hidden">

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[130px]" />

        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-green-400/10 blur-[130px]" />

        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <motion.main
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 w-full max-w-6xl min-h-[680px] grid lg:grid-cols-2 overflow-hidden rounded-[28px] bg-white shadow-[0_30px_100px_rgba(0,0,0,0.35)]"
      >

        {/* LEFT BRAND PANEL */}
        <section className="hidden lg:flex flex-col justify-between relative overflow-hidden bg-gradient-to-br from-[#0b3022] via-[#0b241b] to-[#07170f] p-12 text-white">

          <div className="absolute -right-32 top-32 w-80 h-80 rounded-full border border-emerald-400/10" />

          <div className="absolute -right-20 top-44 w-56 h-56 rounded-full border border-emerald-400/10" />

          <div className="absolute bottom-20 -left-24 w-72 h-72 rounded-full bg-emerald-400/10 blur-[90px]" />

          {/* Nexora AI Logo */}
          <div className="relative z-10 flex items-center gap-3">
            <img
              src="/nexora-logo.png"
              alt="Nexora AI Logo"
              width="48"
              height="48"
              className="h-12 w-12 rounded-xl object-cover shadow-lg shadow-emerald-500/20"
            />

            <div className="flex flex-col">
              <span className="text-2xl font-extrabold tracking-tight leading-none">
                Nexora <span className="text-emerald-400">AI</span>
              </span>

              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[2px] text-emerald-100/50">
                Career. Reimagined.
              </span>
            </div>
          </div>

          {/* Main content */}
          <div className="relative z-10 max-w-md py-12">
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 text-emerald-300 text-xs font-semibold mb-7">
              <span>✦</span>
              YOUR CAREER JOURNEY STARTS HERE
            </div>

            <h2 className="text-[42px] leading-[1.18] font-bold tracking-tight">
              Unlock Your
              <span className="block text-emerald-400">
                Potential.
              </span>
              Shape Your Future.
            </h2>

            <p className="mt-6 text-sm leading-7 text-emerald-50/60 max-w-sm">
              Prepare smarter, build confidence and move closer to your dream
              career with intelligent AI-powered placement preparation.
            </p>

            <div className="mt-10 space-y-4">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 flex items-center justify-center rounded-full bg-emerald-400/15 text-emerald-400">
                    <FaCheckCircle className="text-xs" />
                  </div>

                  <span className="text-sm text-white/80">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom */}
          <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-6">
            <p className="text-xs text-white/40">
              Intelligence. Innovation.
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-300/70">
              <FaGraduationCap />
              Build your future
            </div>
          </div>
        </section>

        {/* RIGHT AUTH PANEL */}
        <section className="flex flex-col justify-center bg-white px-6 py-10 sm:px-12 lg:px-14">

          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center justify-center gap-3 mb-9">
            <img
              src="/nexora-logo.png"
              alt="Nexora AI Logo"
              width="44"
              height="44"
              className="h-11 w-11 rounded-xl object-cover shadow-md"
            />

            <div>
              <h1 className="text-2xl font-extrabold text-[#0b3022]">
                Nexora <span className="text-emerald-600">AI</span>
              </h1>

              <p className="text-[10px] tracking-[2px] uppercase text-slate-400">
                Career. Reimagined.
              </p>
            </div>
          </div>

          <div className="w-full max-w-md mx-auto">

            {/* Heading */}
            <div className="mb-8">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-5">
                <span className="text-2xl">✦</span>
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                {isLogin ? "Welcome back!" : "Create your account"}
              </h2>

              <p className="text-sm text-slate-500 mt-2 leading-6">
                {isLogin
                  ? "Enter your details to continue your journey."
                  : "Join Nexora AI and take the next step in your career."}
              </p>
            </div>

            {/* Login / Register tabs */}
            <div className="grid grid-cols-2 p-1.5 bg-slate-100 rounded-xl mb-7">
              <button
                type="button"
                onClick={() => {
                  setIsLogin(true);
                  resetMessages();
                }}
                disabled={loading}
                className={`py-3 rounded-lg text-sm font-semibold transition-all ${
                  isLogin
                    ? "bg-white text-emerald-700 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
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
                disabled={loading}
                className={`py-3 rounded-lg text-sm font-semibold transition-all ${
                  !isLogin
                    ? "bg-white text-emerald-700 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Register
              </button>
            </div>

            {/* Messages */}
            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
                  role="alert"
                >
                  {error}
                </motion.div>
              )}

              {success && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
                  role="status"
                >
                  {success}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Full name */}
              {!isLogin && (
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Full name
                  </label>

                  <div className="relative">
                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />

                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      required
                      autoComplete="name"
                      disabled={loading}
                      className="w-full h-12 rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email address
                </label>

                <div className="relative">
                  <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                    disabled={loading}
                    className="w-full h-12 rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>

                <div className="relative">
                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    autoComplete={
                      isLogin ? "current-password" : "new-password"
                    }
                    disabled={loading}
                    className="w-full h-12 rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-12 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-600 transition"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* Forgot password */}
              {isLogin && (
                <div className="flex justify-end -mt-1">
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    disabled={loading}
                    className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 disabled:opacity-50"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="group w-full h-12 flex items-center justify-center gap-3 rounded-xl bg-[#0b3022] hover:bg-emerald-800 text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-emerald-900/10 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading
                  ? "Please wait..."
                  : isLogin
                    ? "Sign in to your account"
                    : "Create your account"}

                {!loading && (
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-7">
              <div className="flex-1 h-px bg-slate-200" />

              <span className="text-[10px] font-bold tracking-[1.5px] text-slate-400">
                OR CONTINUE WITH
              </span>

              <div className="flex-1 h-px bg-slate-200" />
            </div>

            {/* Google login */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full h-12 flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 text-slate-700 font-semibold text-sm transition-all disabled:opacity-60"
            >
              <FaGoogle className="text-[#4285F4] text-base" />
              Continue with Google
            </button>

            {/* Footer */}
            <p className="text-center text-xs text-slate-400 leading-6 mt-8">
              By continuing, you agree to our{" "}
              <span className="text-emerald-700 font-semibold">
                Terms of Service
              </span>{" "}
              and{" "}
              <span className="text-emerald-700 font-semibold">
                Privacy Policy
              </span>.
            </p>
          </div>
        </section>
      </motion.main>
    </div>
  );
};

export default Auth;
