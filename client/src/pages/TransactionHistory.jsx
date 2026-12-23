
import React, {
  useEffect,
  useState,
  useMemo,
  useCallback,
  useRef
} from "react";

import axios from "axios";
import { ServerUrl } from "../config";

import {
  BsArrowDownCircleFill,
  BsArrowUpCircleFill,
  BsClockHistory,
  BsWallet2,
  BsArrowLeftRight
} from "react-icons/bs";

import { FiLoader, FiRefreshCw } from "react-icons/fi";

const REQUEST_TIMEOUT = 30000;

const formatDate = (date) => {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "N/A";
  }

  return parsedDate.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
};

const formatSource = (source) => {
  if (!source) return "Other";

  return source
    .replaceAll("_", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const getStatusStyle = (status) => {
  switch (status) {
    case "completed":
      return "bg-green-100 text-green-700";

    case "pending":
      return "bg-yellow-100 text-yellow-700";

    case "failed":
      return "bg-red-100 text-red-700";

    default:
      return "bg-gray-100 text-gray-600";
  }
};

const TransactionHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const controllerRef = useRef(null);
  const mountedRef = useRef(true);

  // Fetch transactions
  const fetchTransactions = useCallback(async () => {
    // Cancel previous request if still running
    controllerRef.current?.abort();

    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${ServerUrl}/api/user/transactions`,
        {
          withCredentials: true,
          signal: controller.signal,
          timeout: REQUEST_TIMEOUT
        }
      );

      if (
        controller.signal.aborted ||
        !mountedRef.current
      ) {
        return;
      }

      if (response.data?.success) {
        setTransactions(
          Array.isArray(response.data.transactions)
            ? response.data.transactions
            : []
        );
      } else {
        setError("Unable to load transactions.");
      }

    } catch (err) {
      if (
        axios.isCancel(err) ||
        err.code === "ERR_CANCELED"
      ) {
        return;
      }

      console.error("Transaction history error:", err);

      if (!controller.signal.aborted && mountedRef.current) {
        setError(
          err.response?.data?.message ||
          "Unable to load transaction history."
        );
      }

    } finally {
      if (
        !controller.signal.aborted &&
        mountedRef.current
      ) {
        setLoading(false);
      }
    }
  }, []);

  // Initial fetch and cleanup
  useEffect(() => {
    mountedRef.current = true;

    fetchTransactions();

    return () => {
      mountedRef.current = false;
      controllerRef.current?.abort();
    };
  }, [fetchTransactions]);

  // Calculate credit statistics in one pass
  const stats = useMemo(() => {
    return transactions.reduce(
      (result, item) => {
        const amount = Number(item.amount) || 0;

        if (item.type === "credit") {
          result.earned += amount;
        } else if (item.type === "debit") {
          result.spent += amount;
        }

        return result;
      },
      {
        earned: 0,
        spent: 0
      }
    );
  }, [transactions]);

  return (
    <div className="min-h-screen bg-[#f6faf7] p-4 md:p-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Transaction History
            </h1>

            <p className="text-gray-500 mt-2">
              Track all your credits earned and spent on Nexora AI.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchTransactions}
            disabled={loading}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 disabled:opacity-60 transition"
          >
            <FiRefreshCw className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <p className="text-gray-500">Total Transactions</p>
              <BsArrowLeftRight className="text-2xl text-blue-600" />
            </div>

            <h2 className="text-3xl font-bold mt-3 text-gray-800">
              {transactions.length}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <p className="text-gray-500">Credits Earned</p>
              <BsArrowDownCircleFill className="text-2xl text-green-600" />
            </div>

            <h2 className="text-3xl font-bold mt-3 text-green-600">
              +{stats.earned}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <p className="text-gray-500">Credits Spent</p>
              <BsArrowUpCircleFill className="text-2xl text-red-500" />
            </div>

            <h2 className="text-3xl font-bold mt-3 text-red-500">
              -{stats.spent}
            </h2>
          </div>

        </div>

        {/* Transaction Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-semibold text-gray-800">
              All Transactions
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Your complete credits activity.
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-16 gap-3 text-gray-500">
              <FiLoader className="animate-spin text-xl" />
              Loading transactions...
            </div>
          ) : error ? (
            <div className="text-center py-16">
              <p className="text-red-500 mb-4">{error}</p>

              <button
                type="button"
                onClick={fetchTransactions}
                className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Try Again
              </button>
            </div>
          ) : transactions.length === 0 ? (
            <div className="text-center py-16">
              <BsClockHistory className="text-5xl text-gray-300 mx-auto mb-4" />

              <h3 className="text-lg font-semibold text-gray-700">
                No transactions yet
              </h3>

              <p className="text-gray-500 mt-2">
                Your credits activity will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">

                <thead className="bg-gray-50 text-gray-500 text-sm">
                  <tr>
                    <th className="px-6 py-4">Transaction</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">Credits</th>
                    <th className="px-6 py-4">Balance After</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Date</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {transactions.map((item) => (
                    <tr
                      key={item._id}
                      className="hover:bg-green-50/50 transition"
                    >
                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-800">
                          {item.description || formatSource(item.source)}
                        </p>

                        <p className="text-xs text-gray-400 mt-1">
                          {formatSource(item.source)}
                        </p>
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            item.type === "credit"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {item.type === "credit" ? "Credit" : "Debit"}
                        </span>
                      </td>

                      <td className="px-6 py-4 font-bold">
                        <span
                          className={
                            item.type === "credit"
                              ? "text-green-600"
                              : "text-red-500"
                          }
                        >
                          {item.type === "credit" ? "+" : "-"}
                          {item.amount}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-gray-700 font-medium">
                        {item.balanceAfter}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(item.status)}`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">
                        {formatDate(item.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}

        </div>

        {/* Information */}
        <div className="mt-6 bg-green-50 border border-green-100 rounded-xl p-4 flex items-start gap-3">
          <BsWallet2 className="text-green-700 text-xl mt-1" />

          <div>
            <h3 className="font-semibold text-green-800">
              Credits Information
            </h3>

            <p className="text-sm text-green-700 mt-1">
              Each completed AI interview costs 10 credits.
              All credit transactions are recorded here.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TransactionHistory;
