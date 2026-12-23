
import React, { useState, useCallback, useRef, useEffect } from "react";
import axios from "axios";
import { ServerUrl } from "../config";

const CodeExecutionTest = () => {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const requestRef = useRef(null);
  const mountedRef = useRef(true);
  const runningRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
      requestRef.current?.abort();
    };
  }, []);

  const testCodeExecution = useCallback(async () => {
    if (runningRef.current) return;

    runningRef.current = true;

    const controller = new AbortController();
    requestRef.current = controller;

    try {
      setLoading(true);
      setResult("");

      const response = await axios.post(
        `${ServerUrl}/api/code/run`,
        {
          language: "python",
          code: "print('Hello Nexora AI!')",
          input: "",
        },
        {
          withCredentials: true,
          signal: controller.signal,
          timeout: 30000,
        }
      );

      if (!mountedRef.current) return;

      setResult(
        response.data?.output ||
        response.data?.error ||
        "No output"
      );
    } catch (error) {
      if (
        !mountedRef.current ||
        axios.isCancel(error) ||
        error.code === "ERR_CANCELED"
      ) {
        return;
      }

      setResult(
        error.response?.data?.message ||
        error.response?.data?.error ||
        (error.code === "ECONNABORTED"
          ? "Request timed out. Please try again."
          : error.message || "Something went wrong.")
      );
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }

      runningRef.current = false;

      if (requestRef.current === controller) {
        requestRef.current = null;
      }
    }
  }, []);

  return (
    <div className="m-5 rounded-xl border p-5">
      <h2 className="mb-3 text-lg font-bold">
        Test Code Execution
      </h2>

      <button
        type="button"
        onClick={testCodeExecution}
        disabled={loading}
        aria-busy={loading}
        className="rounded-lg bg-green-600 px-5 py-2 text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Running..." : "Run Test Code"}
      </button>

      {result && (
        <pre
          role="status"
          aria-live="polite"
          className="mt-4 whitespace-pre-wrap break-words rounded-lg bg-gray-100 p-3 text-black"
        >
          {result}
        </pre>
      )}
    </div>
  );
};

export default React.memo(CodeExecutionTest);
