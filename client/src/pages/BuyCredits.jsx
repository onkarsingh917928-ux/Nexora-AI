
import React, { memo, useMemo, useState, useCallback } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  BsCoin,
  BsCheckCircleFill,
  BsLightningChargeFill,
  BsShieldCheck,
  BsArrowLeft
} from "react-icons/bs";

// Static package data
const PACKAGES = [
  {
    id: 1,
    credits: 100,
    price: 49,
    label: "Starter",
    description: "Perfect for getting started"
  },
  {
    id: 2,
    credits: 250,
    price: 99,
    label: "Popular",
    description: "More practice, better preparation",
    popular: true
  },
  {
    id: 3,
    credits: 500,
    price: 179,
    label: "Professional",
    description: "For serious placement preparation"
  },
  {
    id: 4,
    credits: 1000,
    price: 299,
    label: "Ultimate",
    description: "Maximum interview practice"
  }
];

// Individual package card
const PackageCard = memo(({ item, isSelected, onSelect }) => {
  const handleSelect = useCallback(() => {
    onSelect(item.id);
  }, [item.id, onSelect]);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      onClick={handleSelect}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleSelect();
        }
      }}
      className={`relative cursor-pointer bg-white rounded-2xl p-6 border-2 transition-all hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 ${
        isSelected
          ? "border-green-600 shadow-md"
          : "border-gray-100"
      }`}
    >
      {item.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-600 text-white text-xs font-semibold px-4 py-1 rounded-full">
          MOST POPULAR
        </span>
      )}

      <div className="flex justify-between items-center mb-5">
        <div className="bg-green-50 text-green-700 p-3 rounded-xl">
          <BsCoin size={24} />
        </div>

        {isSelected && (
          <BsCheckCircleFill
            className="text-green-600"
            size={22}
          />
        )}
      </div>

      <h3 className="text-lg font-bold text-gray-900">
        {item.label}
      </h3>

      <p className="text-sm text-gray-500 mt-1">
        {item.description}
      </p>

      <div className="mt-6">
        <h2 className="text-3xl font-extrabold text-gray-900">
          {item.credits}
        </h2>

        <p className="text-sm text-gray-500">
          Credits
        </p>
      </div>

      <div className="border-t border-gray-100 mt-5 pt-4">
        <span className="text-2xl font-bold text-green-700">
          ₹{item.price}
        </span>

        <span className="text-xs text-gray-400 ml-2">
          / package
        </span>
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          handleSelect();
        }}
        aria-pressed={isSelected}
        className={`w-full mt-5 py-3 rounded-xl font-semibold transition ${
          isSelected
            ? "bg-green-600 text-white"
            : "bg-green-50 text-green-700 hover:bg-green-100"
        }`}
      >
        {isSelected ? "Selected" : "Choose Package"}
      </button>
    </div>
  );
});

PackageCard.displayName = "PackageCard";

// Order summary
const OrderSummary = memo(({ selected }) => {
  if (!selected) return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mt-10">
      <h2 className="text-xl font-bold text-gray-900 mb-5">
        Order Summary
      </h2>

      <div className="flex justify-between items-center py-3 border-b border-gray-100">
        <span className="text-gray-500">Selected Package</span>

        <span className="font-semibold text-gray-900">
          {selected.label}
        </span>
      </div>

      <div className="flex justify-between items-center py-3 border-b border-gray-100">
        <span className="text-gray-500">Credits</span>

        <span className="font-semibold text-gray-900">
          {selected.credits}
        </span>
      </div>

      <div className="flex justify-between items-center py-3">
        <span className="text-gray-500">Total Amount</span>

        <span className="text-2xl font-bold text-green-700">
          ₹{selected.price}
        </span>
      </div>

      <button
        disabled
        className="w-full mt-5 py-3 rounded-xl bg-gray-300 text-gray-600 font-semibold cursor-not-allowed"
      >
        Payment Integration Coming Soon
      </button>

      <div className="flex items-center justify-center gap-2 text-gray-400 text-xs mt-4">
        <BsShieldCheck />
        Secure payment will be enabled soon.
      </div>
    </div>
  );
});

OrderSummary.displayName = "OrderSummary";

const BuyCredits = () => {
  const navigate = useNavigate();

  const userData = useSelector((state) => state.user.userData);

  const [selectedPackage, setSelectedPackage] = useState(2);

  const selected = useMemo(
    () => PACKAGES.find((item) => item.id === selectedPackage),
    [selectedPackage]
  );

  const handlePackageSelect = useCallback((packageId) => {
    setSelectedPackage(packageId);
  }, []);

  const handleBack = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#f6faf7] p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">

        {/* Back Button */}
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-gray-500 hover:text-green-700 mb-6 transition"
        >
          <BsArrowLeft />
          Back
        </button>

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-green-700 mb-2">
            CREDIT STORE
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Buy Credits
          </h1>

          <p className="text-gray-500 mt-2">
            Get more credits and continue your placement preparation.
          </p>
        </div>

        {/* Current Balance */}
        <div className="bg-gradient-to-r from-green-700 to-emerald-500 rounded-2xl p-6 text-white mb-10 shadow-lg">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-green-100 text-sm">
                Your Available Balance
              </p>

              <div className="flex items-center gap-3 mt-2">
                <BsCoin size={32} />

                <h2 className="text-4xl font-bold">
                  {userData?.credits ?? 0}
                </h2>
              </div>

              <p className="text-green-100 text-sm mt-2">
                Credits available in your account
              </p>
            </div>

            <BsLightningChargeFill
              size={65}
              className="text-green-200 opacity-80"
            />
          </div>
        </div>

        {/* Packages Heading */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Choose Your Package
          </h2>

          <p className="text-gray-500 mt-1">
            Select a package that suits your preparation needs.
          </p>
        </div>

        {/* Package Cards */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {PACKAGES.map((item) => (
            <PackageCard
              key={item.id}
              item={item}
              isSelected={selectedPackage === item.id}
              onSelect={handlePackageSelect}
            />
          ))}
        </div>

        {/* Order Summary */}
        <OrderSummary selected={selected} />

        {/* Footer Note */}
        <div className="text-center mt-8 text-sm text-gray-400">
          <p>Credits are used for AI-powered interview sessions.</p>
        </div>

      </div>
    </div>
  );
};

export default BuyCredits;
