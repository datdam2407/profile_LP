"use client";

import React, { useState } from "react";
import {
  Camera,
  CheckCircle2,
  Flashlight,
  Home,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Wifi,
  XCircle,
  BookOpen,
  Compass,
  Image as ImageIcon,
  Settings,
} from "lucide-react";
import { useLanguage } from "./language";
import { WALLPAPERS, WallpaperId, WallpaperStage } from "./anime-wallpapers";
import { SignCode, TrafficSignSvg } from "./traffic-signs";
import { SHOW_GPLX_A1 } from "@/lib/features";

type DemoApp = "kuro" | "gplx";
type ScreenMode = "lock" | "home";

interface QuizQuestion {
  code: SignCode;
  promptVi: string;
  promptEn: string;
  options: {
    key: "A" | "B" | "C";
    vi: string;
    en: string;
  }[];
  correctKey: "A" | "B" | "C";
  explanationVi: string;
  explanationEn: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    code: "P.104",
    promptVi: "Biển báo P.104 này có ý nghĩa gì?",
    promptEn: "What does Vietnamese sign P.104 mean?",
    options: [
      {
        key: "A",
        vi: "Cấm xe mô tô (trừ xe ưu tiên)",
        en: "No motorcycles (except priority vehicles)",
      },
      {
        key: "B",
        vi: "Cấm tất cả xe cơ giới đi qua",
        en: "All motor vehicles prohibited",
      },
      {
        key: "C",
        vi: "Đường dành riêng cho xe mô tô",
        en: "Motorcycles-only lane",
      },
    ],
    correctKey: "A",
    explanationVi:
      "Biển P.104 thuộc nhóm biển cấm: báo đường cấm các loại xe mô tô đi qua (trừ xe gắn máy và các xe ưu tiên theo quy định).",
    explanationEn:
      "Sign P.104 is a prohibition sign banning motorcycles from entering (excluding mopeds and authorized priority vehicles).",
  },
  {
    code: "W.207a",
    promptVi: "Gặp biển W.207a, bạn đang đi trên tuyến đường nào?",
    promptEn: "Seeing sign W.207a, which road are you riding on?",
    options: [
      {
        key: "A",
        vi: "Đường không ưu tiên cắt đường ưu tiên",
        en: "Non-priority road crossing a priority road",
      },
      {
        key: "B",
        vi: "Đường ưu tiên giao với đường không ưu tiên",
        en: "Priority road meeting a non-priority road",
      },
      {
        key: "C",
        vi: "Ngã tư có đèn tín hiệu giao thông",
        en: "Signalized four-way intersection",
      },
    ],
    correctKey: "B",
    explanationVi:
      "Biển W.207a báo trước nơi giao nhau với đường không ưu tiên từ cả hai bên; xe trên tuyến có biển này được quyền đi trước.",
    explanationEn:
      "Sign W.207a warns of an intersection with non-priority side roads; drivers on this main road hold right of way.",
  },
  {
    code: "R.301d",
    promptVi: "Biển hiệu lệnh R.301d yêu cầu người lái làm gì?",
    promptEn: "What does mandatory sign R.301d require?",
    options: [
      {
        key: "A",
        vi: "Được phép đi thẳng hoặc rẽ phải",
        en: "Go straight or turn right",
      },
      {
        key: "B",
        vi: "Cảnh báo chỗ ngoặt nguy hiểm bên phải",
        en: "Warning: sharp right curve ahead",
      },
      {
        key: "C",
        vi: "Các xe chỉ được phép rẽ phải",
        en: "Vehicles must turn right only",
      },
    ],
    correctKey: "C",
    explanationVi:
      "Biển R.301d thuộc nhóm hiệu lệnh (nền xanh, mũi tên trắng): bắt buộc các xe chỉ được rẽ phải (trừ xe ưu tiên theo luật).",
    explanationEn:
      "Sign R.301d is a mandatory command sign (blue disc, white arrow): vehicles must turn right only (except priority vehicles).",
  },
];

export function HeroPhone() {
  const { lang } = useLanguage();
  const vi = lang === "vi";

  const [activeApp, setActiveApp] = useState<DemoApp>("kuro");
  const [wallpaperId, setWallpaperId] = useState<WallpaperId>("kyoto-twilight");
  const [screenMode, setScreenMode] = useState<ScreenMode>("lock");
  const [motionEnabled, setMotionEnabled] = useState<boolean>(true);

  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, "A" | "B" | "C">>({});

  const visibleApp: DemoApp = SHOW_GPLX_A1 ? activeApp : "kuro";

  const currentWallpaper =
    WALLPAPERS.find((w) => w.id === wallpaperId) ?? WALLPAPERS[0];
  const currentQuestion = QUIZ_QUESTIONS[questionIndex];
  const selectedKey = answers[questionIndex];
  const isAnswered = Boolean(selectedKey);
  const isCorrect = selectedKey === currentQuestion.correctKey;

  const score = QUIZ_QUESTIONS.reduce((acc, q, idx) => {
    return acc + (answers[idx] === q.correctKey ? 1 : 0);
  }, 0);
  const answeredCount = Object.keys(answers).length;

  const handleSelectAnswer = (key: "A" | "B" | "C") => {
    setAnswers((prev) => ({ ...prev, [questionIndex]: key }));
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setQuestionIndex(0);
  };

  return (
    <div className="hero-showcase" aria-label={vi ? "Bản xem thử tương tác ứng dụng" : "Interactive app preview"}>
      {/* App Switcher Segmented Bar */}
      {SHOW_GPLX_A1 && (
        <div className="showcase-tabs" role="tablist" aria-label={vi ? "Chọn ứng dụng xem thử" : "Select app demo"}>
          <button
            type="button"
            role="tab"
            id="tab-kuro"
            aria-selected={visibleApp === "kuro"}
            aria-controls="panel-kuro"
            className={`showcase-tab ${visibleApp === "kuro" ? "is-active" : ""}`}
            onClick={() => setActiveApp("kuro")}
          >
            <span className="tab-index">01</span>
            <span className="tab-text">Kuro 4K</span>
          </button>
          <button
            type="button"
            role="tab"
            id="tab-gplx"
            aria-selected={visibleApp === "gplx"}
            aria-controls="panel-gplx"
            className={`showcase-tab ${visibleApp === "gplx" ? "is-active" : ""}`}
            onClick={() => setActiveApp("gplx")}
          >
            <span className="tab-index">02</span>
            <span className="tab-text">GPLX A1</span>
          </button>
        </div>
      )}

      {/* Android Hardware Frame */}
      <div className="android-shell">
        <div className="android-bezel">
          {/* Status bar & punch-hole camera */}
          <div className={`android-statusbar ${visibleApp === "gplx" ? "is-light-ui" : ""}`}>
            <span className="status-time">21:46</span>
            <span className="status-camera" aria-hidden="true" />
            <span className="status-icons" aria-hidden="true">
              <Wifi size={11} />
              <span className="battery-pill">98%</span>
            </span>
          </div>

          {/* Screen Content */}
          {visibleApp === "kuro" ? (
            <div
              id="panel-kuro"
              role={SHOW_GPLX_A1 ? "tabpanel" : undefined}
              aria-labelledby={SHOW_GPLX_A1 ? "tab-kuro" : undefined}
              className="android-screen kuro-screen"
            >
              <WallpaperStage activeId={wallpaperId} motionEnabled={motionEnabled} />
              <div className="kuro-scrim" aria-hidden="true" />

              {screenMode === "lock" ? (
                <div className="kuro-lock-overlay">
                  <div className="lock-top">
                    <span className="lock-badge">
                      <Lock size={11} aria-hidden="true" />
                    </span>
                    <div className="lock-clock">21:46</div>
                    <div className="lock-date">
                      {vi ? "Th 5, 3 tháng 12" : "Thu, Dec 3"}
                    </div>
                  </div>

                  <div className="lock-notif">
                    <span className="lock-notif-dot" style={{ background: currentWallpaper.swatch }} />
                    <div>
                      <strong>Kuro Anime 4K</strong>
                      <span>
                        {vi ? currentWallpaper.titleVi : currentWallpaper.titleEn} ·{" "}
                        {motionEnabled
                          ? vi
                            ? "Đang phát động"
                            : "Live motion"
                          : vi
                            ? "Chế độ tĩnh 4K"
                            : "4K still frame"}
                      </span>
                    </div>
                  </div>

                  <div className="lock-bottom-actions" aria-hidden="true">
                    <span className="lock-shortcut">
                      <Flashlight size={13} />
                    </span>
                    <span className="kuro-res-tag">{currentWallpaper.resolution}</span>
                    <span className="lock-shortcut">
                      <Camera size={13} />
                    </span>
                  </div>
                </div>
              ) : (
                <div className="kuro-home-overlay">
                  <div className="home-glance">
                    <span className="glance-date">{vi ? "Th 5, 3 Thg 12" : "Thu, Dec 3"}</span>
                    <span className="glance-meta">24°C · {vi ? currentWallpaper.titleVi : currentWallpaper.titleEn}</span>
                  </div>

                  <div className="home-search-pill" aria-hidden="true">
                    <Search size={12} />
                    <span>{vi ? "Tìm ứng dụng & hình nền..." : "Search apps & wallpapers..."}</span>
                  </div>

                  <div className="home-dock-wrap" aria-hidden="true">
                    <div className="home-dock">
                      <span className="dock-app dock-kuro">4K</span>
                      <span className="dock-app">
                        <BookOpen size={14} />
                      </span>
                      <span className="dock-app">
                        <ImageIcon size={14} />
                      </span>
                      <span className="dock-app">
                        <Compass size={14} />
                      </span>
                      <span className="dock-app">
                        <Settings size={14} />
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="android-gesture-bar" aria-hidden="true" />
            </div>
          ) : (
            <div
              id="panel-gplx"
              role="tabpanel"
              aria-labelledby="tab-gplx"
              className="android-screen gplx-screen"
            >
              <div className="gplx-header">
                <div>
                  <span className="gplx-kicker">ÔN THI GPLX A1</span>
                  <strong className="gplx-progress">
                    {vi ? `Câu 0${questionIndex + 1} / 03` : `Q 0${questionIndex + 1} / 03`}
                  </strong>
                </div>
                <div className="gplx-score-pill">
                  {vi ? "Đúng" : "Score"}: {score}/{QUIZ_QUESTIONS.length}
                </div>
              </div>

              {/* Traffic Sign Display */}
              <div className="gplx-sign-card">
                <TrafficSignSvg code={currentQuestion.code} size={68} />
                <div className="gplx-sign-meta">
                  <span className="gplx-sign-code">{currentQuestion.code}</span>
                  <p className="gplx-prompt">
                    {vi ? currentQuestion.promptVi : currentQuestion.promptEn}
                  </p>
                </div>
              </div>

              {/* Quiz Answer Options */}
              <div className="gplx-options" role="group" aria-label={vi ? "Các phương án trả lời" : "Answer choices"}>
                {currentQuestion.options.map((opt) => {
                  const chosen = selectedKey === opt.key;
                  const rightOption = opt.key === currentQuestion.correctKey;
                  let stateClass = "";
                  if (isAnswered) {
                    if (rightOption) stateClass = "is-correct";
                    else if (chosen) stateClass = "is-wrong";
                  }
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      className={`gplx-option ${stateClass}`}
                      onClick={() => handleSelectAnswer(opt.key)}
                      aria-pressed={chosen}
                    >
                      <span className="opt-key">{opt.key}</span>
                      <span className="opt-label">{vi ? opt.vi : opt.en}</span>
                      {isAnswered && rightOption && (
                        <CheckCircle2 size={14} className="opt-icon" aria-hidden="true" />
                      )}
                      {isAnswered && chosen && !rightOption && (
                        <XCircle size={14} className="opt-icon" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Immediate Explanation Box */}
              <div
                className={`gplx-explain ${
                  isAnswered ? (isCorrect ? "explain-ok" : "explain-warn") : "explain-idle"
                }`}
                aria-live="polite"
              >
                {isAnswered ? (
                  <>
                    <strong>
                      {isCorrect
                        ? vi
                          ? "Chính xác!"
                          : "Correct!"
                        : vi
                          ? `Đáp án đúng: ${currentQuestion.correctKey}`
                          : `Correct answer: ${currentQuestion.correctKey}`}
                    </strong>
                    <p>{vi ? currentQuestion.explanationVi : currentQuestion.explanationEn}</p>
                  </>
                ) : (
                  <p className="explain-hint">
                    {vi
                      ? "Chọn một đáp án để xem giải thích luật giao thông ngay."
                      : "Pick an option to view the official traffic rule explanation."}
                  </p>
                )}
              </div>

              {/* Quiz Navigation */}
              <div className="gplx-nav">
                <button
                  type="button"
                  className="gplx-nav-btn"
                  disabled={questionIndex === 0}
                  onClick={() => setQuestionIndex((i) => Math.max(0, i - 1))}
                >
                  {vi ? "Trước" : "Prev"}
                </button>
                {answeredCount === QUIZ_QUESTIONS.length ? (
                  <button
                    type="button"
                    className="gplx-nav-btn is-primary"
                    onClick={handleResetQuiz}
                  >
                    <RotateCcw size={12} aria-hidden="true" />
                    {vi ? "Làm lại" : "Retry"}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="gplx-nav-btn is-primary"
                    onClick={() =>
                      setQuestionIndex((i) => (i + 1) % QUIZ_QUESTIONS.length)
                    }
                  >
                    {vi ? "Câu tiếp" : "Next"}
                  </button>
                )}
              </div>

              <div className="android-gesture-bar is-dark-bar" aria-hidden="true" />
            </div>
          )}
        </div>
      </div>

      {/* Contextual Control Deck underneath Android Phone */}
      {visibleApp === "kuro" ? (
        <div className="phone-deck">
          <div className="deck-row" role="group" aria-label={vi ? "Chọn hình nền 4K" : "Choose 4K wallpaper"}>
            {WALLPAPERS.map((wp) => (
              <button
                key={wp.id}
                type="button"
                className={`deck-chip ${wallpaperId === wp.id ? "is-active" : ""}`}
                aria-pressed={wallpaperId === wp.id}
                onClick={() => setWallpaperId(wp.id)}
              >
                <span className="chip-swatch" style={{ background: wp.swatch }} aria-hidden="true" />
                <span>{vi ? wp.titleVi : wp.titleEn}</span>
              </button>
            ))}
          </div>

          <div className="deck-row deck-row-split">
            <div className="deck-segment" role="group" aria-label={vi ? "Chế độ màn hình" : "Screen preview mode"}>
              <button
                type="button"
                className={screenMode === "lock" ? "is-active" : ""}
                aria-pressed={screenMode === "lock"}
                onClick={() => setScreenMode("lock")}
              >
                <Lock size={12} aria-hidden="true" />
                <span>{vi ? "Màn hình khóa" : "Lock screen"}</span>
              </button>
              <button
                type="button"
                className={screenMode === "home" ? "is-active" : ""}
                aria-pressed={screenMode === "home"}
                onClick={() => setScreenMode("home")}
              >
                <Home size={12} aria-hidden="true" />
                <span>{vi ? "Màn hình chính" : "Home screen"}</span>
              </button>
            </div>

            <button
              type="button"
              className={`deck-motion-btn ${motionEnabled ? "is-on" : ""}`}
              aria-pressed={motionEnabled}
              onClick={() => setMotionEnabled((prev) => !prev)}
            >
              {motionEnabled ? (
                <Pause size={12} aria-hidden="true" />
              ) : (
                <Play size={12} aria-hidden="true" />
              )}
              <span>
                {motionEnabled
                  ? vi
                    ? "Chuyển động: Bật"
                    : "Motion: On"
                  : vi
                    ? "Chuyển động: Tắt"
                    : "Motion: Off"}
              </span>
            </button>
          </div>
        </div>
      ) : (
        <div className="phone-deck">
          <div className="deck-row" role="group" aria-label={vi ? "Chuyển nhanh câu hỏi biển báo" : "Jump to sign question"}>
            {QUIZ_QUESTIONS.map((q, idx) => {
              const answered = answers[idx];
              const right = answered === q.correctKey;
              return (
                <button
                  key={q.code}
                  type="button"
                  className={`deck-chip ${questionIndex === idx ? "is-active" : ""}`}
                  aria-pressed={questionIndex === idx}
                  onClick={() => setQuestionIndex(idx)}
                >
                  <Sparkles
                    size={11}
                    aria-hidden="true"
                    style={{
                      color: answered
                        ? right
                          ? "var(--sage)"
                          : "var(--accent)"
                        : "var(--muted)",
                    }}
                  />
                  <span>{q.code}</span>
                </button>
              );
            })}
          </div>
          <p className="deck-caption">
            {vi
              ? "Thử nhanh 3 biển báo chuẩn QCVN 41:2019 ngay trên trình duyệt."
              : "Try 3 official Vietnamese road signs right inside the browser."}
          </p>
        </div>
      )}
    </div>
  );
}
