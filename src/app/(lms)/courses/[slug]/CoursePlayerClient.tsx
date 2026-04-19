"use client";

import { useState } from "react";
import Link from "next/link";
import { VideoPlayer } from "@/components/lms/VideoPlayer";
import { QuizEngine } from "@/components/lms/QuizEngine";
import { courseLevelLabel, formatPrice } from "@/lib/utils";

interface Lesson {
  id: string;
  title: string;
  videoUrl: string;
  duration: number;
  orderIndex: number;
  isFree: boolean;
  quiz: {
    id: string;
    passingScore: number;
    timeLimit: number | null;
    questions: {
      id: string;
      text: string;
      options: string[];
      orderIndex: number;
    }[];
  } | null;
}

interface Module {
  id: string;
  title: string;
  orderIndex: number;
  lessons: Lesson[];
}

interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  isoStandard: string;
  level: string;
  price: number;
  isPaid: boolean;
  duration: string;
  modules: Module[];
}

interface Props {
  course: Course;
  enrollment: any;
  progressMap: Record<string, { completed: boolean; watchedSeconds: number }>;
  isLoggedIn: boolean;
}

export function CoursePlayerClient({
  course,
  enrollment,
  progressMap,
  isLoggedIn,
}: Props) {
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Flatten all lessons
  const allLessons = course.modules.flatMap((m) => m.lessons);

  // Find first incomplete lesson or first lesson
  const currentLesson =
    activeLesson ||
    allLessons.find((l) => !progressMap[l.id]?.completed) ||
    allLessons[0];

  const completedCount = allLessons.filter((l) => progressMap[l.id]?.completed).length;
  const progressPercent = allLessons.length > 0
    ? Math.round((completedCount / allLessons.length) * 100)
    : 0;

  const handleEnroll = async () => {
    if (!isLoggedIn) {
      window.location.href = `/login?callbackUrl=/courses/${course.slug}`;
      return;
    }
    if (!enrollment) {
      const res = await fetch("/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId: course.id }),
      });
      const data = await res.json();
      if (data.needsPayment) {
        window.location.href = `/checkout?courseId=${course.id}`;
      } else {
        window.location.reload();
      }
    }
  };

  const hasAccess = enrollment || currentLesson?.isFree;

  if (!currentLesson) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-[#7f8c8d]">Хичээл олдсонгүй.</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#faf8f4]">
      {/* Sidebar */}
      {sidebarOpen && (
        <aside className="w-72 bg-white border-r border-[rgba(184,134,11,.12)] flex-shrink-0 overflow-y-auto">
          {/* Course info header */}
          <div className="p-5 border-b border-[rgba(184,134,11,.12)]">
            <Link href="/dashboard" className="text-xs text-[#7f8c8d] hover:text-[#b8860b] mb-2 inline-block">
              ← Dashboard
            </Link>
            <h2 className="font-bold text-sm text-[#0f1923] leading-snug mb-2">
              {course.title}
            </h2>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex-1 h-1.5 bg-[#f5f1ea] rounded-full overflow-hidden">
                <div className="h-full bg-[#b8860b]" style={{ width: `${progressPercent}%` }} />
              </div>
              <span className="text-xs text-[#7f8c8d]">{progressPercent}%</span>
            </div>
            <div className="text-xs text-[#7f8c8d]">
              {completedCount}/{allLessons.length} хичээл дууссан
            </div>
          </div>

          {/* Modules */}
          <div className="p-3">
            {course.modules.map((module) => (
              <div key={module.id} className="mb-4">
                <div className="text-xs font-semibold text-[#7f8c8d] uppercase tracking-wider px-2 py-1 mb-1">
                  {module.title}
                </div>
                {module.lessons.map((lesson) => {
                  const isActive = currentLesson.id === lesson.id;
                  const isDone = progressMap[lesson.id]?.completed;

                  return (
                    <button
                      key={lesson.id}
                      onClick={() => {
                        if (!enrollment && !lesson.isFree) {
                          handleEnroll();
                          return;
                        }
                        setActiveLesson(lesson);
                        setShowQuiz(false);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all mb-0.5 ${
                        isActive
                          ? "bg-[rgba(184,134,11,.08)] text-[#b8860b] font-semibold"
                          : "text-[#2c3e50] hover:bg-[#f5f1ea]"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          isDone
                            ? "border-[#b8860b] bg-[#b8860b]"
                            : isActive
                            ? "border-[#b8860b]"
                            : "border-[rgba(184,134,11,.2)]"
                        }`}>
                          {isDone && <span className="text-white text-[8px]">✓</span>}
                        </div>
                        <span className="line-clamp-1">{lesson.title}</span>
                      </div>
                      <div className="text-[10px] text-[#7f8c8d] ml-6 mt-0.5">
                        {Math.floor(lesson.duration / 60)}:{(lesson.duration % 60).toString().padStart(2, "0")}
                        {lesson.quiz && <span className="ml-2">📝</span>}
                        {lesson.isFree && <span className="ml-2 text-[#b8860b]">FREE</span>}
                      </div>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </aside>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <div className="bg-white border-b border-[rgba(184,134,11,.12)] px-6 py-3 flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen((s) => !s)}
            className="text-[#7f8c8d] hover:text-[#0f1923]"
          >
            {sidebarOpen ? "◀" : "▶"}
          </button>
          <div className="flex-1">
            <div className="text-sm font-semibold text-[#0f1923]">
              {currentLesson.title}
            </div>
            <div className="text-xs text-[#7f8c8d]">
              {course.title} • {courseLevelLabel(course.level)}
            </div>
          </div>
          {!enrollment && (
            <button
              onClick={handleEnroll}
              className="px-5 py-2 rounded-lg bg-[#b8860b] text-white text-sm font-bold hover:bg-[#d4a017] transition-all"
            >
              {course.price === 0 ? "Үнэгүй эхлэх" : `₮${course.price.toLocaleString()} - Бүртгүүлэх`}
            </button>
          )}
        </div>

        {/* Content area */}
        <div className="flex-1 p-6 max-w-4xl mx-auto w-full">
          {hasAccess ? (
            <>
              {showQuiz && currentLesson.quiz ? (
                <QuizEngine
                  quizId={currentLesson.quiz.id}
                  questions={currentLesson.quiz.questions}
                  passingScore={currentLesson.quiz.passingScore}
                  timeLimit={currentLesson.quiz.timeLimit}
                  onComplete={(passed) => {
                    if (passed) setShowQuiz(false);
                  }}
                />
              ) : (
                <>
                  <VideoPlayer
                    videoUrl={currentLesson.videoUrl}
                    lessonId={currentLesson.id}
                    lessonTitle={currentLesson.title}
                    initialProgress={progressMap[currentLesson.id]?.watchedSeconds || 0}
                  />

                  {/* Lesson info */}
                  <div className="mt-6 bg-white rounded-xl border border-[rgba(184,134,11,.12)] p-6">
                    <h3 className="font-bold text-[#0f1923] text-lg mb-3">
                      {currentLesson.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-[#7f8c8d] mb-4">
                      <span>
                        {Math.floor(currentLesson.duration / 60)}:{(
                          currentLesson.duration % 60
                        )
                          .toString()
                          .padStart(2, "0")}{" "}
                        минут
                      </span>
                      {currentLesson.isFree && (
                        <span className="px-2 py-0.5 rounded-full bg-[rgba(184,134,11,.08)] text-[#b8860b] text-xs font-bold">
                          ҮЗЭХ БОЛОМЖТОЙ
                        </span>
                      )}
                    </div>

                    {currentLesson.quiz && (
                      <button
                        onClick={() => setShowQuiz(true)}
                        className="mt-4 px-6 py-3 rounded-lg bg-[#0f1923] text-white font-semibold text-sm hover:bg-[#142332] transition-all flex items-center gap-2"
                      >
                        📝 Шалгалт өгөх
                        <span className="text-xs opacity-60">
                          ({currentLesson.quiz.questions.length} асуулт)
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Next lesson button */}
                  {(() => {
                    const currentIdx = allLessons.findIndex(
                      (l) => l.id === currentLesson.id
                    );
                    const nextLesson = allLessons[currentIdx + 1];
                    if (!nextLesson) return null;
                    return (
                      <div className="mt-6 text-right">
                        <button
                          onClick={() => {
                            setActiveLesson(nextLesson);
                            setShowQuiz(false);
                          }}
                          className="px-6 py-3 rounded-lg bg-[#b8860b] text-white font-semibold text-sm hover:bg-[#d4a017] transition-all"
                        >
                          Дараах хичээл →
                        </button>
                      </div>
                    );
                  })()}
                </>
              )}
            </>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 rounded-full bg-[rgba(184,134,11,.08)] mx-auto mb-6 flex items-center justify-center text-3xl">
                🔒
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#0f1923] mb-3">
                Энэ хичээлд хандах эрхгүй
              </h3>
              <p className="text-[#7f8c8d] mb-8 max-w-md mx-auto">
                Энэ сургалтад бүртгүүлснээр бүх HD видео хичээлүүд болон шалгалтад хандах боломжтой болно.
              </p>
              <button
                onClick={handleEnroll}
                className="px-8 py-4 rounded-xl bg-[#b8860b] text-white font-bold text-base hover:bg-[#d4a017] transition-all"
              >
                {course.price === 0
                  ? "Үнэгүй эхлэх →"
                  : `${formatPrice(course.price)} - Бүртгүүлэх →`}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
