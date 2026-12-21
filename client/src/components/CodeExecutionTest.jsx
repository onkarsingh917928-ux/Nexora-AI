
import React, { useState } from "react";
import axios from "axios";
import { ServerUrl } from "../config";

const CodeExecutionTest = () => {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const testCodeExecution = async () => {
    try {
      setLoading(true);
      setResult("");

      const response = await axios.post(
        `${ServerUrl}/api/code/run`,
        {
          language: "python",
          code: "print('Hello InterviewIQ')",
          input: ""
        },
        {
          withCredentials: true
        }
      );

      setResult(
        response.data.output || response.data.error || "No output"
      );
    } catch (error) {
      setResult(
        error.response?.data?.message || error.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-5 m-5 rounded-xl border">
      <h2 className="text-lg font-bold mb-3">
        Test Code Execution
      </h2>

      <button
        onClick={testCodeExecution}
        disabled={loading}
        className="bg-green-600 text-white px-5 py-2 rounded-lg"
      >
        {loading ? "Running..." : "Run Test Code"}
      </button>

      {result && (
        <pre className="mt-4 p-3 bg-gray-100 text-black rounded-lg whitespace-pre-wrap">
          {result}
        </pre>
      )}
    </div>
  );
};

export default CodeExecutionTest;
