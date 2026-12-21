
import React, { useState } from "react";
import axios from "axios";
import {
  BsFileEarmarkPdf,
  BsCloudUpload,
  BsCheckCircle,
  BsLightbulb,
  BsArrowRepeat,
  BsBriefcase,
  BsStars
} from "react-icons/bs";
import { ServerUrl } from "../../config";

const ResumeAnalyzer = () => {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (event) => {
    const selected = event.target.files?.[0];
    setError("");
    setAnalysis(null);

    if (!selected) {
      setFile(null);
      return;
    }

    if (
      selected.type !== "application/pdf" ||
      !selected.name.toLowerCase().endsWith(".pdf")
    ) {
      setFile(null);
      setError("Please select a PDF file.");
      event.target.value = "";
      return;
    }

    if (selected.size > 5 * 1024 * 1024) {
      setFile(null);
      setError("PDF size must be 5 MB or less.");
      event.target.value = "";
      return;
    }

    setFile(selected);
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError("Please choose your resume PDF first.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setAnalysis(null);

      const formData = new FormData();
      formData.append("resume", file);

      const response = await axios.post(
        `${ServerUrl}/api/resume/analyze`,
        formData,
        { withCredentials: true }
      );

      if (!response.data?.success || !response.data?.analysis) {
        throw new Error(
          response.data?.message || "Resume analysis failed."
        );
      }

      setAnalysis(response.data.analysis);
    } catch (err) {
      console.error("Resume analyzer error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to analyze resume. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const score = Math.max(
    0,
    Math.min(100, Number(analysis?.score) || 0)
  );

  const renderList = (items, emptyText) => {
    if (!Array.isArray(items) || items.length === 0) {
      return <p className="text-sm text-gray-500">{emptyText}</p>;
    }

    return (
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-2 text-sm leading-relaxed text-gray-700"
          >
            <BsCheckCircle className="mt-0.5 shrink-0 text-green-600" />
            <span>{String(item)}</span>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-green-700">
            <BsFileEarmarkPdf size={25} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Upload your resume
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              PDF format only · Maximum file size 5 MB
            </p>
          </div>
        </div>

        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-green-200 bg-green-50/50 px-5 py-10 text-center transition hover:border-green-500 hover:bg-green-50">
          <BsCloudUpload size={34} className="mb-3 text-green-700" />

          <span className="font-semibold text-gray-800">
            {file ? file.name : "Choose your resume PDF"}
          </span>

          <span className="mt-2 text-sm text-gray-500">
            {file
              ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
              : "Click here to browse files"}
          </span>

          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            className="hidden"
            disabled={loading}
          />
        </label>

        {error && (
          <p className="mt-4 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-gray-400">
            Your PDF is processed for analysis and is not saved permanently by this feature.
          </p>

          <button
            type="button"
            onClick={handleAnalyze}
            disabled={!file || loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                Analyzing...
              </>
            ) : (
              <>
                <BsStars />
                Analyze Resume
              </>
            )}
          </button>
        </div>
      </section>

      {loading && (
        <div className="rounded-2xl border border-green-100 bg-white p-8 text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-green-100 border-t-green-600" />
          <p className="mt-4 font-semibold text-gray-800">
            AI is reviewing your resume
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Please keep this page open.
          </p>
        </div>
      )}

      {analysis && !loading && (
        <div className="space-y-6">
          <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-100 bg-white p-6">
              <p className="text-sm text-gray-500">
                Resume review score
              </p>

              <div className="mt-4 flex items-end gap-2">
                <span className="text-5xl font-extrabold text-green-700">
                  {score}
                </span>
                <span className="pb-1 text-gray-400">/100</span>
              </div>

              <div className="mt-4 h-3 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-green-500"
                  style={{ width: `${score}%` }}
                />
              </div>

              <p className="mt-3 text-xs text-gray-400">
                AI-generated guidance, not a guaranteed hiring score.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 md:col-span-2">
              <h3 className="font-bold text-gray-900">
                Overall assessment
              </h3>

              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-gray-600">
                {analysis.summary || "No summary was provided."}
              </p>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-100 bg-white p-6">
              <h3 className="mb-4 flex items-center gap-2 font-bold text-green-700">
                <BsCheckCircle /> Strengths
              </h3>
              {renderList(analysis.strengths, "No strengths listed.")}
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6">
              <h3 className="mb-4 flex items-center gap-2 font-bold text-orange-600">
                <BsLightbulb /> Areas to improve
              </h3>
              {renderList(analysis.improvements, "No improvements listed.")}
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6">
              <h3 className="mb-4 font-bold text-gray-900">
                Skills identified
              </h3>
              {renderList(analysis.skills, "No skills identified.")}
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6">
              <h3 className="mb-4 font-bold text-gray-900">
                Skills to consider developing
              </h3>
              {renderList(analysis.missingSkills, "No additional skills suggested.")}
            </div>
          </section>

          <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-100 bg-white p-6">
              <h3 className="mb-3 font-bold text-gray-900">
                Formatting feedback
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">
                {analysis.formattingFeedback || "No feedback available."}
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6">
              <h3 className="mb-3 font-bold text-gray-900">
                ATS readability feedback
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">
                {analysis.atsFeedback || "No feedback available."}
              </p>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-100 bg-white p-6">
              <h3 className="mb-4 flex items-center gap-2 font-bold text-gray-900">
                <BsBriefcase className="text-green-700" />
                Suggested roles
              </h3>
              {renderList(analysis.recommendedRoles, "No roles suggested.")}
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6">
              <h3 className="mb-4 font-bold text-gray-900">
                Action plan
              </h3>
              {renderList(analysis.actionPlan, "No action plan provided.")}
            </div>
          </section>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setAnalysis(null);
                setFile(null);
                setError("");
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-green-200 px-5 py-3 font-semibold text-green-700 hover:bg-green-50"
            >
              <BsArrowRepeat />
              Analyze another resume
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeAnalyzer;
