"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface Question {
  id: string;
  text: string;
  options: string[];
  orderIndex: number;
}

interface QuizEngineProps {
  quizId: string;
  questions: Question[];
  passingScore: number;
  timeLimit?: number | null; // minutes
  onComplete?: (passed: boolean, score: number) => void;
}

export function QuizEngine({
  quizId,
  questions,
  passingScore,
  timeLimit,
  onComplete,
}: QuizEngineProps) {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timeLimit ? timeLimit * 60 : null);

  // Timer
  useEffect(() => {
    if (timeLeft === null || timeLeft <= 0 || submitted) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, submitted]);

  const currentQuestion = questions[currentIndex];

  const handleSelect = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = async () => {
    if (Object.keys(answers).length < questions.length) {
      alert("Бүх асуултад хариулаарай!");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quizId, answers }),
      });
      const data = await res.json();
      setResult(data.data);
      setSubmitted(true);
      onComplete?.(data.data.passed, data.data.score);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  // Result screen
  if (submitted && result) {
    return (
      <div className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] p-8 text-center max-w-lg mx-auto">
        <div
          className={`w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl ${
            result.passed
              ? "bg-green-100 text-green-600"
              : "bg-red-100 text-red-600"
          }`}
        >
          {result.passed ? "✓" : "✗"}
        </div>

        <h2 className="font-serif text-2xl font-bold text-[#0f1923] mb-2">
          {result.passed ? "Баяр хүргэе!" : "Дахин оролдоно уу"}
        </h2>

        <p className="text-[#7f8c8d] mb-6">
          {result.passed
            ? "Та шалгалтыг амжилттай өнгөрөв."
            : `${result.passingScore}% дээш тэнцэх шаардлагатай байсан.`}
        </p>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-[#faf8f4] rounded-xl p-4">
            <div className="font-serif text-3xl font-bold text-[#b8860b]">
              {result.score}%
            </div>
            <div className="text-xs text-[#7f8c8d]">Таны оноо</div>
          </div>
          <div className="bg-[#faf8f4] rounded-xl p-4">
            <div className="font-serif text-3xl font-bold text-[#0f1923]">
              {result.correctCount}/{result.totalQuestions}
            </div>
            <div className="text-xs text-[#7f8c8d]">Зөв хариулт</div>
          </div>
        </div>

        {result.passed ? (
          <button
            onClick={() => router.back()}
            className="px-8 py-3 rounded-lg bg-[#b8860b] text-white font-bold hover:bg-[#d4a017] transition-all"
          >
            Дараах хичээл →
          </button>
        ) : (
          <button
            onClick={() => {
              setSubmitted(false);
              setAnswers({});
              setResult(null);
              setCurrentIndex(0);
            }}
            className="px-8 py-3 rounded-lg border-2 border-[#b8860b] text-[#b8860b] font-bold hover:bg-[#b8860b] hover:text-white transition-all"
          >
            Дахин өгөх
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-8 bg-white rounded-xl border border-[rgba(184,134,11,.12)] p-4">
        <div className="flex items-center gap-4">
          <span className="text-sm font-semibold text-[#0f1923]">
            Асуулт {currentIndex + 1}/{questions.length}
          </span>
          <div className="w-48 h-1.5 bg-[#faf8f4] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#b8860b] transition-all"
              style={{
                width: `${((currentIndex + 1) / questions.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {timeLeft !== null && (
          <div
            className={`font-mono text-sm font-bold px-3 py-1 rounded-lg ${
              timeLeft < 60 ? "bg-red-100 text-red-600" : "bg-[#faf8f4] text-[#0f1923]"
            }`}
          >
            ⏱ {formatTime(timeLeft)}
          </div>
        )}
      </div>

      {/* Question */}
      <div className="bg-white rounded-2xl border border-[rgba(184,134,11,.12)] p-8 mb-6">
        <h3 className="font-bold text-[#0f1923] text-lg mb-6 leading-snug">
          {currentQuestion.text}
        </h3>

        <div className="space-y-3">
          {currentQuestion.options.map((option, i) => (
            <button
              key={i}
              onClick={() => handleSelect(currentQuestion.id, i)}
              className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all ${
                answers[currentQuestion.id] === i
                  ? "border-[#b8860b] bg-[rgba(184,134,11,.05)]"
                  : "border-[rgba(184,134,11,.12)] hover:border-[#b8860b]"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                    answers[currentQuestion.id] === i
                      ? "border-[#b8860b] bg-[#b8860b]"
                      : "border-[rgba(184,134,11,.3)]"
                  }`}
                >
                  {answers[currentQuestion.id] === i && (
                    <div className="w-2 h-2 rounded-full bg-white" />
                  )}
                </div>
                <span className="text-sm text-[#2c3e50]">{option}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
          disabled={currentIndex === 0}
          className="px-6 py-2.5 rounded-lg border border-[rgba(184,134,11,.12)] text-sm font-semibold text-[#7f8c8d] hover:border-[#b8860b] hover:text-[#b8860b] transition-all disabled:opacity-30"
        >
          ← Буцах
        </button>

        {currentIndex < questions.length - 1 ? (
          <button
            onClick={() => setCurrentIndex((i) => i + 1)}
            className="px-6 py-2.5 rounded-lg bg-[#b8860b] text-white text-sm font-bold hover:bg-[#d4a017] transition-all"
          >
            Дараах →
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={loading || Object.keys(answers).length < questions.length}
            className="px-8 py-2.5 rounded-lg bg-[#0f1923] text-white text-sm font-bold hover:bg-[#142332] transition-all disabled:opacity-50"
          >
            {loading ? "Шалгаж байна..." : "Шалгалт өгөх"}
          </button>
        )}
      </div>
    </div>
  );
}
