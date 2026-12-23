
import React, {
  useEffect,
  useState,
  useCallback,
  useRef
} from "react";

import axios from "axios";
import { ServerUrl } from "../config";

import {
  BsCheckCircleFill,
  BsXCircleFill,
  BsClockHistory,
  BsCodeSlash,
  BsArrowLeft,
  BsEye
} from "react-icons/bs";

import { FiLoader } from "react-icons/fi";

const DEFAULT_STATS = {
  total: 0,
  accepted: 0,
  rejected: 0
};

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

const getStatusStyle = (status) => {
  return status === "Accepted"
    ? "bg-green-100 text-green-700"
    : "bg-red-100 text-red-700";
};

const SubmissionHistory = () => {
  const [submissions, setSubmissions] = useState([]);
  const [stats, setStats] = useState(DEFAULT_STATS);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");

  const detailsControllerRef = useRef(null);
  const mountedRef = useRef(true);

  // Fetch submission history
  useEffect(() => {
    const controller = new AbortController();

    const fetchSubmissions = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `${ServerUrl}/api/submission/my-submissions`,
          {
            withCredentials: true,
            signal: controller.signal,
            timeout: REQUEST_TIMEOUT
          }
        );

        if (controller.signal.aborted) return;

        if (response.data?.success) {
          setSubmissions(
            Array.isArray(response.data.submissions)
              ? response.data.submissions
              : []
          );

          setStats({
            ...DEFAULT_STATS,
            ...(response.data.stats || {})
          });
        } else {
          setError("Unable to load submission history.");
        }

      } catch (err) {
        if (
          axios.isCancel(err) ||
          err.code === "ERR_CANCELED"
        ) {
          return;
        }

        console.error("Submission history error:", err);

        if (!controller.signal.aborted) {
          setError(
            err.response?.data?.message ||
            "Unable to load submission history."
          );
        }

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchSubmissions();

    return () => controller.abort();
  }, []);

  // Cleanup pending details request
  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
      detailsControllerRef.current?.abort();
    };
  }, []);

  // View submission details
  const handleViewDetails = useCallback(async (id) => {
    detailsControllerRef.current?.abort();

    const controller = new AbortController();
    detailsControllerRef.current = controller;

    setDetailsLoading(true);
    setDetailsError("");
    setSelectedSubmission(null);

    try {
      const response = await axios.get(
        `${ServerUrl}/api/submission/${id}`,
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
        setSelectedSubmission(response.data.submission);
      } else {
        setDetailsError("Unable to load submission details.");
      }

    } catch (err) {
      if (
        axios.isCancel(err) ||
        err.code === "ERR_CANCELED"
      ) {
        return;
      }

      console.error("Submission details error:", err);

      if (!controller.signal.aborted && mountedRef.current) {
        setDetailsError(
          err.response?.data?.message ||
          "Unable to load submission details."
        );
      }

    } finally {
      if (
        !controller.signal.aborted &&
        mountedRef.current
      ) {
        setDetailsLoading(false);
      }
    }
  }, []);

  // Back to submission list
  const handleBack = useCallback(() => {
    detailsControllerRef.current?.abort();

    setSelectedSubmission(null);
    setDetailsError("");
    setDetailsLoading(false);
  }, []);

  // Selected submission details screen
  if (selectedSubmission) {
    const item = selectedSubmission;

    return (
      <div className="min-h-screen bg-[#f6faf7] p-4 md:p-8">
        <div className="max-w-6xl mx-auto">

          <button
            type="button"
            onClick={handleBack}
            className="flex items-center gap-2 text-green-700 font-semibold mb-7 hover:text-green-800"
          >
            <BsArrowLeft />
            Back to Submissions
          </button>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                  {item.problemTitle}
                </h1>

                <p className="text-gray-500 mt-2">
                  Submission Details
                </p>
              </div>

              <span className={`px-4 py-2 rounded-full text-sm font-bold w-fit ${getStatusStyle(item.status)}`}>
                {item.status}
              </span>

            </div>

            {/* Information Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm text-gray-500">Language</p>

                <h3 className="font-bold text-gray-800 uppercase mt-2">
                  {item.language}
                </h3>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm text-gray-500">Test Cases</p>

                <h3 className="font-bold text-gray-800 mt-2">
                  {item.passedTestCases}/{item.totalTestCases}
                </h3>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm text-gray-500">Execution Time</p>

                <h3 className="font-bold text-gray-800 mt-2">
                  {item.executionTime} s
                </h3>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm text-gray-500">Submitted At</p>

                <h3 className="font-bold text-gray-800 mt-2 text-sm">
                  {formatDate(item.createdAt)}
                </h3>
              </div>

            </div>

            {/* Submitted Code */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <BsCodeSlash className="text-green-600 text-xl" />

                <h2 className="text-xl font-bold text-gray-800">
                  Submitted Code
                </h2>
              </div>

              <div className="bg-[#111827] rounded-xl overflow-hidden">

                <div className="flex items-center justify-between px-5 py-3 border-b border-gray-700">
                  <span className="text-gray-300 text-sm">
                    Source Code
                  </span>

                  <span className="text-green-400 text-xs uppercase font-semibold">
                    {item.language}
                  </span>
                </div>

                <pre className="p-5 overflow-x-auto text-sm text-green-300 leading-7 whitespace-pre">
                  <code>{item.code}</code>
                </pre>

              </div>
            </div>

            <div className="mt-6 text-xs text-gray-400">
              Submission ID: {item._id}
            </div>

          </div>
        </div>
      </div>
    );
  }

  // Submission history screen
  return (
    <div className="min-h-screen bg-[#f6faf7] p-4 md:p-8">

      <div className="max-w-7xl mx-auto">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Submission History
          </h1>

          <p className="text-gray-500 mt-2">
            Track your coding submissions and performance.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <p className="text-gray-500">Total Submissions</p>
              <BsCodeSlash className="text-2xl text-blue-600" />
            </div>

            <h2 className="text-3xl font-bold mt-3 text-gray-800">
              {stats.total}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <p className="text-gray-500">Accepted</p>
              <BsCheckCircleFill className="text-2xl text-green-600" />
            </div>

            <h2 className="text-3xl font-bold mt-3 text-green-600">
              {stats.accepted}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <p className="text-gray-500">Not Accepted</p>
              <BsXCircleFill className="text-2xl text-red-500" />
            </div>

            <h2 className="text-3xl font-bold mt-3 text-red-500">
              {stats.rejected}
            </h2>
          </div>

        </div>

        {/* Submission Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-semibold text-gray-800">
              Recent Submissions
            </h2>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-16 gap-3 text-gray-500">
              <FiLoader className="animate-spin text-xl" />
              Loading submissions...
            </div>
          ) : error ? (
            <div className="text-center py-16 text-red-500">
              {error}
            </div>
          ) : submissions.length === 0 ? (
            <div className="text-center py-16">
              <BsClockHistory className="text-5xl text-gray-300 mx-auto mb-4" />

              <h3 className="text-lg font-semibold text-gray-700">
                No submissions yet
              </h3>

              <p className="text-gray-500 mt-2">
                Solve today's problem to see your submissions here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">

              <table className="w-full text-left">

                <thead className="bg-gray-50 text-gray-500 text-sm">
                  <tr>
                    <th className="px-6 py-4">Problem</th>
                    <th className="px-6 py-4">Language</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Test Cases</th>
                    <th className="px-6 py-4">Execution Time</th>
                    <th className="px-6 py-4">Submitted At</th>
                    <th className="px-6 py-4">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">

                  {submissions.map((item) => (
                    <tr
                      key={item._id}
                      className="hover:bg-green-50/50 transition"
                    >

                      <td className="px-6 py-4 font-medium text-gray-800">
                        {item.problemTitle}
                      </td>

                      <td className="px-6 py-4 uppercase text-sm text-gray-600">
                        {item.language}
                      </td>

                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(item.status)}`}>
                          {item.status}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {item.passedTestCases}/{item.totalTestCases}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {item.executionTime} s
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">
                        {formatDate(item.createdAt)}
                      </td>

                      <td className="px-6 py-4">
                        <button
                          type="button"
                          onClick={() => handleViewDetails(item._id)}
                          className="flex items-center gap-2 text-green-700 hover:text-green-900 font-semibold text-sm"
                        >
                          <BsEye />
                          View
                        </button>
                      </td>

                    </tr>
                  ))}

                </tbody>
              </table>

            </div>
          )}

          {/* Details Loading / Error */}
          {detailsLoading && (
            <div className="flex justify-center items-center gap-3 py-6 text-gray-500 border-t">
              <FiLoader className="animate-spin" />
              Loading submission details...
            </div>
          )}

          {detailsError && (
            <div className="text-center py-5 text-red-500 border-t">
              {detailsError}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default SubmissionHistory;
