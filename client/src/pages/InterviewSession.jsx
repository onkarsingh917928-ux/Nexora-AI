
import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo
} from "react";

import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setUserdata } from "../redux/userSlice";
import axios from "axios";

import {
  BsArrowLeft,
  BsArrowRight,
  BsStars,
  BsClock,
  BsSend,
  BsAward,
  BsCheckCircle,
  BsLightbulb,
  BsMic,
  BsMicMute,
  BsVolumeUp,
  BsStopCircle
} from "react-icons/bs";

import { ServerUrl } from "../config";

const TOTAL_QUESTIONS = 5;
const API_TIMEOUT = 60000;

// Reusable component kept outside InterviewSession to avoid
// recreating the component on every parent render.
const SkillScores = React.memo(({ scores }) => {
  if (!Array.isArray(scores) || scores.length === 0) {
    return null;
  }

  return (
    <div className="border border-green-100 rounded-2xl p-5 mt-5">
      <h3 className="font-bold text-gray-900 mb-4">
        Skill-wise Performance
      </h3>

      {scores.map((skill, index) => {
        const score = Math.min(
          10,
          Math.max(0, Number(skill.score) || 0)
        );

        return (
          <div key={`${skill.skill}-${index}`} className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="font-semibold text-gray-700">
                {skill.skill}
              </span>

              <span className="font-bold text-green-700">
                {score}/10
              </span>
            </div>

            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-500 rounded-full transition-all"
                style={{ width: `${score * 10}%` }}
              />
            </div>

            {skill.feedback && (
              <p className="text-sm text-gray-500 mt-2">
                {skill.feedback}
              </p>
            )}

            {skill.improvement && (
              <p className="text-sm text-orange-600 mt-1">
                Improve: {skill.improvement}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
});

SkillScores.displayName = "SkillScores";

const InterviewSession = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const userData = useSelector((state) => state.user.userData);

  const setup = location.state;
  const isVoiceMode = setup?.mode === "voice";

  // Refs
  const started = useRef(false);
  const saveRequestIdRef = useRef(null);
  const recognitionRef = useRef(null);
  const finalTranscriptRef = useRef("");
  const questionRef = useRef("");
  const sessionStartedAtRef = useRef(Date.now());

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState([]);

  const [evaluation, setEvaluation] = useState(null);

  const [loadingQuestion, setLoadingQuestion] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [completed, setCompleted] = useState(false);

  const [error, setError] = useState("");

  const [isRecording, setIsRecording] = useState(false);

  const [speechSupported] = useState(() => {
    if (typeof window === "undefined") return false;

    return Boolean(
      window.SpeechRecognition ||
      window.webkitSpeechRecognition
    );
  });

  const [speechError, setSpeechError] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Stop question audio.
  const stopSpeaking = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      window.speechSynthesis
    ) {
      window.speechSynthesis.cancel();
    }

    setIsSpeaking(false);
  }, []);

  // Read current question aloud.
  const speakQuestion = useCallback(() => {
    if (
      !questionRef.current ||
      typeof window === "undefined" ||
      !window.speechSynthesis ||
      !window.SpeechSynthesisUtterance
    ) {
      setSpeechError(
        "Speech playback is not supported in this browser."
      );
      return;
    }

    stopSpeaking();

    const utterance = new window.SpeechSynthesisUtterance(
      questionRef.current
    );

    utterance.lang = "en-IN";
    utterance.rate = 0.95;
    utterance.pitch = 1;

    utterance.onstart = () => {
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);

      setSpeechError(
        "Unable to speak this question. You can read it on screen."
      );
    };

    window.speechSynthesis.speak(utterance);
  }, [stopSpeaking]);

  // Stop microphone recording.
  const stopRecording = useCallback(() => {
    const recognition = recognitionRef.current;

    if (recognition) {
      try {
        recognition.stop();
      } catch {
        // Recognition may already have stopped.
      }
    }

    setIsRecording(false);
  }, []);

  // Cleanup browser speech resources when leaving the page.
  useEffect(() => {
    return () => {
      const recognition = recognitionRef.current;

      if (recognition) {
        try {
          recognition.onstart = null;
          recognition.onresult = null;
          recognition.onerror = null;
          recognition.onend = null;
          recognition.stop();
        } catch {
          // Ignore cleanup errors.
        }
      }

      if (
        typeof window !== "undefined" &&
        window.speechSynthesis
      ) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Generate interview question.
  const loadQuestion = useCallback(
    async (previousQuestions = []) => {
      if (!setup) return false;

      stopRecording();
      stopSpeaking();

      setSpeechError("");

      try {
        setLoadingQuestion(true);
        setError("");
        setQuestion("");

        questionRef.current = "";

        const response = await axios.post(
          `${ServerUrl}/api/interview/question`,
          {
            role: setup.role,
            difficulty: setup.difficulty,
            previousQuestions
          },
          {
            withCredentials: true,
            timeout: API_TIMEOUT
          }
        );

        if (
          !response.data.success ||
          !response.data.question
        ) {
          throw new Error(
            response.data.message ||
              "Question generation failed."
          );
        }

        questionRef.current = response.data.question;
        setQuestion(response.data.question);

        return true;
      } catch (err) {
        setError(
          err.response?.data?.message ||
            (err.code === "ECONNABORTED"
              ? "Question generation timed out. Please try again."
              : err.message) ||
            "Unable to generate question."
        );

        return false;
      } finally {
        setLoadingQuestion(false);
      }
    },
    [setup, stopRecording, stopSpeaking]
  );

  // Automatically speak every new question in voice mode.
  useEffect(() => {
    if (
      isVoiceMode &&
      question &&
      !loadingQuestion &&
      !completed
    ) {
      const timer = window.setTimeout(() => {
        speakQuestion();
      }, 350);

      return () => window.clearTimeout(timer);
    }
  }, [
    question,
    isVoiceMode,
    loadingQuestion,
    completed,
    speakQuestion
  ]);

  // Start interview once.
  useEffect(() => {
    if (!setup) {
      navigate("/dashboard/interview", {
        replace: true
      });

      return;
    }

    if (!started.current) {
      started.current = true;

      sessionStartedAtRef.current = Date.now();

      loadQuestion([]);
    }
  }, [setup, navigate, loadQuestion]);

  // Start voice recording.
  const startRecording = useCallback(() => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechError(
        "Speech recognition is not supported in this browser. Please use Chrome or Edge."
      );

      return;
    }

    if (
      isRecording ||
      submitting ||
      evaluation ||
      saving
    ) {
      return;
    }

    stopSpeaking();
    setSpeechError("");

    finalTranscriptRef.current = answer.trim();

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => {
      setIsRecording(true);
    };

    recognition.onresult = (event) => {
      let interimTranscript = "";

      for (
        let i = event.resultIndex;
        i < event.results.length;
        i += 1
      ) {
        const transcript =
          event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          finalTranscriptRef.current =
            `${finalTranscriptRef.current} ${transcript}`.trim();
        } else {
          interimTranscript += transcript;
        }
      }

      setAnswer(
        [
          finalTranscriptRef.current,
          interimTranscript.trim()
        ]
          .filter(Boolean)
          .join(" ")
      );
    };

    recognition.onerror = (event) => {
      setIsRecording(false);

      if (
        event.error === "not-allowed" ||
        event.error === "service-not-allowed"
      ) {
        setSpeechError(
          "Microphone permission was denied. Allow microphone access in your browser settings."
        );
      } else if (event.error === "no-speech") {
        setSpeechError(
          "No speech was detected. Try speaking a little closer to your microphone."
        );
      } else if (event.error !== "aborted") {
        setSpeechError(
          `Speech recognition error: ${event.error}. Please try recording again.`
        );
      }
    };

    recognition.onend = () => {
      setIsRecording(false);
      setAnswer(finalTranscriptRef.current);
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch {
      setIsRecording(false);

      setSpeechError(
        "Could not start the microphone. Please check microphone permission and try again."
      );
    }
  }, [
    answer,
    evaluation,
    isRecording,
    saving,
    submitting,
    stopSpeaking
  ]);

  // Evaluate submitted answer.
  const handleEvaluate = useCallback(async () => {
    const submittedAnswer = answer.trim();

    if (
      !submittedAnswer ||
      !question ||
      submitting ||
      evaluation ||
      saving
    ) {
      return;
    }

    stopRecording();
    stopSpeaking();

    try {
      setSubmitting(true);
      setError("");

      const response = await axios.post(
        `${ServerUrl}/api/interview/evaluate`,
        {
          role: setup.role,
          difficulty: setup.difficulty,
          question,
          answer: submittedAnswer
        },
        {
          withCredentials: true,
          timeout: API_TIMEOUT
        }
      );

      if (
        !response.data.success ||
        !response.data.evaluation
      ) {
        throw new Error(
          response.data.message ||
            "Evaluation failed."
        );
      }

      const result = response.data.evaluation;

      setEvaluation(result);

      setAnswers((prev) => [
        ...prev,
        {
          question,
          answer: submittedAnswer,
          evaluation: result
        }
      ]);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          (err.code === "ECONNABORTED"
            ? "Evaluation timed out. Please try again."
            : err.message) ||
          "Unable to evaluate your answer."
      );
    } finally {
      setSubmitting(false);
    }
  }, [
    answer,
    question,
    submitting,
    evaluation,
    saving,
    setup,
    stopRecording,
    stopSpeaking
  ]);

  // Save completed interview or load next question.
  const handleNext = useCallback(async () => {
    if (
      !evaluation ||
      saving ||
      loadingQuestion
    ) {
      return;
    }

    stopRecording();
    stopSpeaking();

    // Final question: save complete interview.
    if (answers.length >= TOTAL_QUESTIONS) {
      try {
        setSaving(true);
        setError("");

        const questions = answers.map((item) => ({
          question: item.question,
          answer: item.answer,

          score:
            Number(item.evaluation.score) || 0,

          feedback:
            item.evaluation.feedback || "",

          strengths:
            Array.isArray(item.evaluation.strengths)
              ? item.evaluation.strengths
              : [],

          improvements:
            Array.isArray(item.evaluation.improvements)
              ? item.evaluation.improvements
              : [],

          idealAnswer:
            item.evaluation.idealAnswer || "",

          skillScores:
            Array.isArray(item.evaluation.skillScores)
              ? item.evaluation.skillScores
              : []
        }));

        if (!saveRequestIdRef.current) {
          saveRequestIdRef.current =
            crypto.randomUUID();
        }

        const actualDuration = Math.max(
          1,
          Math.round(
            (Date.now() -
              sessionStartedAtRef.current) /
              1000
          )
        );

        const response = await axios.post(
          `${ServerUrl}/api/interview/save`,
          {
            role: setup.role,
            difficulty: setup.difficulty,
            mode: setup.mode,
            duration: actualDuration,
            questions,
            idempotencyKey: saveRequestIdRef.current
          },
          {
            withCredentials: true,
            timeout: API_TIMEOUT
          }
        );

        if (!response.data.success) {
          throw new Error(
            response.data.message ||
              "Could not save interview."
          );
        }

        // Update Redux credits after successful save.
        if (typeof response.data.credits === "number") {
          dispatch(
            setUserdata({
              ...(userData || {}),
              credits: response.data.credits
            })
          );
        }

        setCompleted(true);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            (err.code === "ECONNABORTED"
              ? "Saving timed out. Please try again."
              : err.message) ||
            "Unable to save interview."
        );
      } finally {
        setSaving(false);
      }

      return;
    }

    // Load next question.
    const previousQuestions = answers.map(
      (item) => item.question
    );

    const success = await loadQuestion(
      previousQuestions
    );

    if (success) {
      setAnswer("");
      finalTranscriptRef.current = "";

      setEvaluation(null);
      setSpeechError("");
    }
  }, [
    evaluation,
    saving,
    loadingQuestion,
    answers,
    setup,
    dispatch,
    userData,
    stopRecording,
    stopSpeaking,
    loadQuestion
  ]);

  // Derived values.
  const averageScore = useMemo(() => {
    if (!answers.length) return "0.0";

    const total = answers.reduce(
      (sum, item) =>
        sum +
        (Number(item.evaluation.score) || 0),
      0
    );

    return (total / answers.length).toFixed(1);
  }, [answers]);

  const progress = useMemo(
    () => (answers.length / TOTAL_QUESTIONS) * 100,
    [answers.length]
  );

  if (!setup) return null;

  // Completed interview screen.
  if (completed) {
    return (
      <div className="min-h-screen bg-[#f5faf6] p-5 md:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl border border-green-100 p-8 text-center">
            <BsAward className="text-5xl text-green-600 mx-auto" />

            <h1 className="text-3xl font-bold text-gray-900 mt-4">
              Interview Completed!
            </h1>

            <p className="text-gray-500 mt-2">
              Your interview has been saved successfully.
            </p>

            <p className="text-sm text-gray-500 mt-2">
              {setup.role} | {setup.difficulty} | {setup.mode}
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-green-50 rounded-2xl p-5">
                <p className="text-gray-500 text-sm">
                  Average Score
                </p>

                <h2 className="text-3xl font-bold text-green-700 mt-2">
                  {averageScore}/10
                </h2>
              </div>

              <div className="bg-green-50 rounded-2xl p-5">
                <p className="text-gray-500 text-sm">
                  Questions Answered
                </p>

                <h2 className="text-3xl font-bold text-green-700 mt-2">
                  {answers.length}/{TOTAL_QUESTIONS}
                </h2>
              </div>
            </div>
          </div>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">
            Your Interview Feedback
          </h2>

          <div className="space-y-5">
            {answers.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-3xl p-6"
              >
                <div className="flex justify-between gap-3">
                  <div>
                    <p className="text-xs text-green-600 font-bold">
                      QUESTION {index + 1}
                    </p>

                    <h3 className="font-bold text-gray-900 mt-2">
                      {item.question}
                    </h3>
                  </div>

                  <span className="bg-green-50 text-green-700 rounded-xl px-3 py-2 font-bold h-fit">
                    {item.evaluation.score}/10
                  </span>
                </div>

                <h4 className="font-semibold text-gray-700 mt-5">
                  Your Answer
                </h4>

                <p className="text-gray-600 text-sm mt-2 whitespace-pre-wrap">
                  {item.answer}
                </p>

                <div className="bg-green-50 rounded-xl p-4 mt-5">
                  <h4 className="font-semibold text-green-700">
                    AI Feedback
                  </h4>

                  <p className="text-gray-600 text-sm mt-2">
                    {item.evaluation.feedback}
                  </p>
                </div>

                <SkillScores
                  scores={item.evaluation.skillScores}
                />
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate("/dashboard")}
            className="w-full mt-7 bg-green-600 hover:bg-green-700 text-white rounded-xl py-4 font-semibold"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Active interview screen.
  return (
    <div className="min-h-screen bg-[#f5faf6] p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() =>
            navigate("/dashboard/interview")
          }
          className="flex items-center gap-2 text-gray-500 hover:text-green-700 mb-6"
        >
          <BsArrowLeft /> Back to Setup
        </button>

        <div className="flex flex-col md:flex-row justify-between gap-5 mb-7">
          <div>
            <p className="text-green-600 font-bold text-sm flex items-center gap-2">
              <BsStars /> Nexora AI
            </p>

            <h1 className="text-3xl font-bold text-gray-900 mt-2">
              AI Interview Session
            </h1>

            <p className="text-gray-500 mt-2">
              Practice your skills and get instant AI feedback.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="bg-white border rounded-xl p-3">
              <p className="text-xs text-gray-400">
                Role
              </p>

              <p className="font-semibold">
                {setup.role}
              </p>
            </div>

            <div className="bg-white border rounded-xl p-3">
              <p className="text-xs text-gray-400">
                Difficulty
              </p>

              <p className="font-semibold">
                {setup.difficulty}
              </p>
            </div>

            <div className="bg-white border rounded-xl p-3">
              <p className="text-xs text-gray-400">
                Duration
              </p>

              <p className="font-semibold flex items-center gap-2">
                <BsClock className="text-green-600" />
                {setup.duration} min
              </p>
            </div>
          </div>
        </div>

        {/* Interview progress */}
        <div className="bg-white rounded-2xl border p-5 mb-6">
          <div className="flex justify-between text-sm mb-3">
            <span className="font-semibold">
              Interview Progress
            </span>

            <span className="text-green-600 font-semibold">
              {answers.length}/{TOTAL_QUESTIONS}
            </span>
          </div>

          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main interview section */}
          <div className="lg:col-span-2 bg-white border rounded-3xl p-6 md:p-8">
            <p className="flex items-center gap-2 text-green-600 font-bold text-sm mb-5">
              <BsStars />
              AI INTERVIEWER{" "}
              {isVoiceMode
                ? "· VOICE MODE"
                : "· TEXT MODE"}
            </p>

            {loadingQuestion && (
              <div className="py-16 text-center">
                <div className="w-10 h-10 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto" />

                <p className="text-gray-600 mt-4">
                  Generating your question...
                </p>
              </div>
            )}

            {!loadingQuestion &&
              error &&
              !question && (
                <div className="text-center py-10">
                  <p className="text-red-600 mb-4">
                    {error}
                  </p>

                  <button
                    onClick={() =>
                      loadQuestion(
                        answers.map(
                          (item) => item.question
                        )
                      )
                    }
                    className="bg-green-600 text-white px-5 py-3 rounded-xl"
                  >
                    Try Again
                  </button>
                </div>
              )}

            {!loadingQuestion && question && (
              <>
                {/* Question */}
                <div className="bg-green-50 border border-green-100 rounded-2xl p-5">
                  <p className="text-xs text-green-600 font-bold mb-3">
                    QUESTION {answers.length + 1} OF{" "}
                    {TOTAL_QUESTIONS}
                  </p>

                  <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                    {question}
                  </h2>

                  {isVoiceMode && (
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={speakQuestion}
                        disabled={isSpeaking}
                        className="inline-flex items-center gap-2 bg-white border border-green-200 text-green-700 px-4 py-2 rounded-xl font-semibold disabled:opacity-50"
                      >
                        <BsVolumeUp />

                        {isSpeaking
                          ? "Speaking..."
                          : "Replay Question"}
                      </button>

                      {isSpeaking && (
                        <button
                          type="button"
                          onClick={stopSpeaking}
                          className="inline-flex items-center gap-2 border border-gray-200 text-gray-600 px-4 py-2 rounded-xl"
                        >
                          <BsStopCircle />
                          Stop audio
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Answer section */}
                {!evaluation && (
                  <div className="mt-6">
                    <label className="font-semibold text-gray-700 block mb-3">
                      {isVoiceMode
                        ? "Your Spoken Answer"
                        : "Your Answer"}
                    </label>

                    {isVoiceMode ? (
                      <>
                        <div className="mb-4 rounded-2xl border border-green-100 bg-green-50 p-4">
                          <div className="flex flex-wrap items-center gap-3">
                            {!isRecording ? (
                              <button
                                type="button"
                                onClick={startRecording}
                                disabled={
                                  submitting ||
                                  saving ||
                                  !speechSupported
                                }
                                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white px-5 py-3 rounded-xl font-semibold"
                              >
                                <BsMic />
                                Start Recording
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={stopRecording}
                                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-xl font-semibold"
                              >
                                <BsMicMute />
                                Stop Recording
                              </button>
                            )}

                            <span
                              className={`text-sm font-medium ${
                                isRecording
                                  ? "text-red-600"
                                  : "text-gray-500"
                              }`}
                            >
                              {isRecording
                                ? "Listening... speak clearly"
                                : speechSupported
                                  ? "Microphone ready"
                                  : "Speech recognition unavailable"}
                            </span>
                          </div>

                          {!speechSupported && (
                            <p className="text-sm text-orange-700 mt-3">
                              Voice recognition is not available in this browser. Please use Chrome or Edge for Voice Interview.
                            </p>
                          )}

                          {speechError && (
                            <p className="text-sm text-red-600 mt-3">
                              {speechError}
                            </p>
                          )}
                        </div>

                        <div className="w-full min-h-36 border border-gray-200 rounded-2xl p-4 bg-gray-50">
                          <p className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">
                            Speech Transcript
                          </p>

                          {answer.trim() ? (
                            <p className="text-gray-800 whitespace-pre-wrap">
                              {answer}
                            </p>
                          ) : (
                            <p className="text-gray-400">
                              {isRecording
                                ? "Listening to your answer..."
                                : "Your spoken answer will appear here after you start recording."}
                            </p>
                          )}
                        </div>

                        <p className="text-xs text-gray-500 mt-2">
                          Your spoken answer is converted to text automatically. No typing is needed in Voice Interview.
                        </p>

                        <div className="flex justify-end items-center gap-3 mt-3">
                          <span className="text-xs text-gray-400">
                            {answer.trim().length} characters
                          </span>

                          <button
                            onClick={handleEvaluate}
                            disabled={
                              !answer.trim() ||
                              submitting ||
                              isRecording ||
                              saving ||
                              !speechSupported
                            }
                            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white px-6 py-3 rounded-xl font-semibold"
                          >
                            {submitting
                              ? "Evaluating..."
                              : "Submit Answer"}

                            <BsSend />
                          </button>
                        </div>

                        {isRecording && (
                          <p className="text-xs text-orange-600 mt-2">
                            Stop recording before submitting your answer.
                          </p>
                        )}
                      </>
                    ) : (
                      <>
                        <textarea
                          value={answer}
                          onChange={(e) =>
                            setAnswer(e.target.value)
                          }
                          disabled={submitting || saving}
                          rows={7}
                          placeholder="Write your answer here..."
                          className="w-full border rounded-2xl p-4 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 resize-y"
                        />

                        <div className="flex flex-wrap justify-between items-center gap-3 mt-3">
                          <span className="text-xs text-gray-400">
                            {answer.trim().length} characters
                          </span>

                          <button
                            onClick={handleEvaluate}
                            disabled={
                              !answer.trim() ||
                              submitting ||
                              saving
                            }
                            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white px-6 py-3 rounded-xl font-semibold"
                          >
                            {submitting
                              ? "Evaluating..."
                              : "Submit Answer"}

                            <BsSend />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* Evaluation */}
                {evaluation && (
                  <div className="mt-7 space-y-5">
                    <div className="bg-green-50 rounded-2xl p-5">
                      <div className="flex justify-between items-center">
                        <h3 className="font-bold text-gray-900">
                          AI Evaluation
                        </h3>

                        <span className="text-2xl font-bold text-green-700">
                          {evaluation.score}/10
                        </span>
                      </div>

                      <p className="text-gray-600 text-sm mt-3">
                        {evaluation.feedback}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="border border-green-100 rounded-2xl p-5">
                        <h3 className="font-bold text-green-700 mb-3">
                          <BsCheckCircle className="inline mr-2" />
                          Strengths
                        </h3>

                        {(evaluation.strengths || []).map(
                          (item, index) => (
                            <p
                              key={index}
                              className="text-sm text-gray-600 mb-2"
                            >
                              • {item}
                            </p>
                          )
                        )}
                      </div>

                      <div className="border border-orange-100 rounded-2xl p-5">
                        <h3 className="font-bold text-orange-600 mb-3">
                          <BsLightbulb className="inline mr-2" />
                          Improvements
                        </h3>

                        {(evaluation.improvements || []).map(
                          (item, index) => (
                            <p
                              key={index}
                              className="text-sm text-gray-600 mb-2"
                            >
                              • {item}
                            </p>
                          )
                        )}
                      </div>
                    </div>

                    <SkillScores
                      scores={evaluation.skillScores}
                    />

                    {evaluation.idealAnswer && (
                      <div className="bg-gray-50 rounded-2xl p-5">
                        <h3 className="font-bold text-gray-900 mb-3">
                          Example of a Strong Answer
                        </h3>

                        <p className="text-sm text-gray-600 whitespace-pre-wrap">
                          {evaluation.idealAnswer}
                        </p>
                      </div>
                    )}

                    <button
                      onClick={handleNext}
                      disabled={saving || loadingQuestion}
                      className="w-full flex justify-center items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white py-4 rounded-xl font-semibold"
                    >
                      {saving
                        ? "Saving Interview..."
                        : answers.length >= TOTAL_QUESTIONS
                          ? "View Interview Results"
                          : "Next Question"}

                      <BsArrowRight />
                    </button>
                  </div>
                )}
              </>
            )}

            {error && question && (
              <p className="text-sm text-red-600 mt-4">
                {error}
              </p>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white border rounded-3xl p-6">
              <h3 className="font-bold text-gray-900 mb-4">
                Interview Tips
              </h3>

              <div className="space-y-4 text-sm text-gray-600">
                <p>• Understand the question carefully.</p>
                <p>• Explain your approach step by step.</p>
                <p>• Give examples from your projects.</p>
                <p>• Keep your answers clear and relevant.</p>
                <p>• Explain why you chose your solution.</p>

                {isVoiceMode && (
                  <p>
                    • Speak at a steady pace and review the transcript before submitting.
                  </p>
                )}
              </div>
            </div>

            <div className="bg-green-50 border border-green-100 rounded-3xl p-6">
              <BsStars className="text-2xl text-green-600 mb-3" />

              <h3 className="font-bold text-gray-900">
                Gemini AI Assistant
              </h3>

              <p className="text-sm text-gray-600 mt-2">
                Gemini generates interview questions and evaluates your answers.
              </p>
            </div>

            <div className="bg-white border rounded-3xl p-6">
              <h3 className="font-bold text-gray-900 mb-4">
                Session Details
              </h3>

              <div className="flex justify-between text-sm mb-3">
                <span className="text-gray-500">
                  Mode
                </span>

                <span className="font-semibold capitalize">
                  {setup.mode}
                </span>
              </div>

              <div className="flex justify-between text-sm mb-3">
                <span className="text-gray-500">
                  Answered
                </span>

                <span className="font-semibold">
                  {answers.length}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-500">
                  Average Score
                </span>

                <span className="font-semibold text-green-700">
                  {answers.length
                    ? `${averageScore}/10`
                    : "--"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewSession;
