"use client";

import { useState } from "react";

type Personality = "Bold Adventurer" | "Cozy Classic" | "Zen Minimalist" | "Night Owl";

interface Answer {
  text: string;
  personality: Personality;
}

interface Question {
  text: string;
  answers: Answer[];
}

interface CoffeeProfile {
  coffee: string;
  tagline: string;
  description: string;
}

const profiles: Record<Personality, CoffeeProfile> = {
  "Bold Adventurer": {
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    description: "Two shots, no fuss. You attack the day like a summit — full force, no turning back.",
  },
  "Cozy Classic": {
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup",
    description: "Familiar, reliable, deeply satisfying. You know what you love and you love it fully.",
  },
  "Zen Minimalist": {
    coffee: "Black Coffee, Single Origin",
    tagline: "Simple. Clean. Perfect.",
    description: "No noise. No extras. Just clarity in a cup — like a desert horizon at dawn.",
  },
  "Night Owl": {
    coffee: "Red Eye",
    tagline: "Sleep is optional",
    description: "Coffee plus an espresso shot. Because the night is young and so are you.",
  },
};

const questions: Question[] = [
  {
    text: "Where in the world would you most want to wake up?",
    answers: [
      { text: "A mountain cabin in the Alps", personality: "Cozy Classic" },
      { text: "A buzzing Tokyo apartment", personality: "Night Owl" },
      { text: "A remote island in the Maldives", personality: "Zen Minimalist" },
      { text: "Base camp on Kilimanjaro", personality: "Bold Adventurer" },
    ],
  },
  {
    text: "You have one free weekend. Where do you go?",
    answers: [
      { text: "A cosy B&B in the Scottish Highlands", personality: "Cozy Classic" },
      { text: "An all-night city bar crawl in Berlin", personality: "Night Owl" },
      { text: "A silent retreat in rural Japan", personality: "Zen Minimalist" },
      { text: "Skydiving in New Zealand", personality: "Bold Adventurer" },
    ],
  },
  {
    text: "Which travel style is most you?",
    answers: [
      { text: "Spontaneous — book nothing, figure it out", personality: "Bold Adventurer" },
      { text: "Planned — researched itinerary, good hotels", personality: "Cozy Classic" },
      { text: "Slow — one place, really soak it in", personality: "Zen Minimalist" },
      { text: "Nocturnal — sleep all day, explore at night", personality: "Night Owl" },
    ],
  },
  {
    text: "You land in a new city. First thing you do?",
    answers: [
      { text: "Find the highest rooftop and take it all in", personality: "Bold Adventurer" },
      { text: "Check in, unpack properly, find a good café", personality: "Cozy Classic" },
      { text: "Walk aimlessly with no destination", personality: "Zen Minimalist" },
      { text: "Sleep until evening, then go out", personality: "Night Owl" },
    ],
  },
  {
    text: "Which climate speaks to your soul?",
    answers: [
      { text: "Cold mountains, crisp air, log fires", personality: "Cozy Classic" },
      { text: "Humid jungle, total sensory overload", personality: "Bold Adventurer" },
      { text: "Dry desert, vast silence, starry nights", personality: "Zen Minimalist" },
      { text: "Warm city nights, neon lights, never sleeps", personality: "Night Owl" },
    ],
  },
];

const personalityOrder: Personality[] = [
  "Bold Adventurer",
  "Cozy Classic",
  "Zen Minimalist",
  "Night Owl",
];

type Screen = "intro" | "quiz" | "results";

const card: React.CSSProperties = {
  background: "#fffaf4",
  border: "1px solid #e8d5b7",
  borderRadius: "20px",
  padding: "48px 44px",
  maxWidth: "540px",
  width: "100%",
  boxShadow: "0 8px 32px rgba(120,80,40,0.10)",
};

const meta: React.CSSProperties = {
  fontFamily: "'Inter', sans-serif",
  fontSize: "11px",
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "3px",
  color: "#a07850",
  marginBottom: "16px",
};

export default function Home() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Personality[]>([]);

  function startQuiz() {
    setScreen("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedAnswer(null);
  }

  function handleNext() {
    if (selectedAnswer === null) return;
    const personality = questions[currentQuestion].answers[selectedAnswer].personality;
    const newAnswers = [...answers, personality];
    setAnswers(newAnswers);
    setSelectedAnswer(null);
    if (currentQuestion + 1 >= questions.length) {
      setScreen("results");
    } else {
      setCurrentQuestion(currentQuestion + 1);
    }
  }

  function calcResults(ans: Personality[]) {
    const counts: Record<Personality, number> = {
      "Bold Adventurer": 0,
      "Cozy Classic": 0,
      "Zen Minimalist": 0,
      "Night Owl": 0,
    };
    for (const a of ans) counts[a]++;
    return personalityOrder
      .map((p) => ({
        personality: p,
        pct: Math.round((counts[p] / ans.length) * 100),
      }))
      .sort((a, b) => b.pct - a.pct);
  }

  if (screen === "intro") {
    return (
      <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
        <div style={card}>
          <p style={meta}>☕ Coffee Personality Quiz</p>
          <h1 style={{ fontFamily: "'Lora', serif", fontSize: "34px", fontWeight: 700, color: "#3d2b1a", lineHeight: 1.25, marginBottom: "16px" }}>
            What&apos;s Your Coffee Personality?
          </h1>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", color: "#7a5c3e", lineHeight: 1.6, marginBottom: "36px" }}>
            Answer 5 geography questions and discover your perfect coffee match.
          </p>
          <button
            onClick={startQuiz}
            style={{ background: "#c47a3a", color: "white", border: "none", borderRadius: "12px", padding: "16px 36px", fontFamily: "'Inter', sans-serif", fontSize: "16px", fontWeight: 600, cursor: "pointer" }}
          >
            Start Quiz →
          </button>
        </div>
      </main>
    );
  }

  if (screen === "quiz") {
    const q = questions[currentQuestion];
    const progress = (currentQuestion / questions.length) * 100;

    return (
      <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
        <div style={card}>
          <p style={{ ...meta, fontSize: "15px" }}>Question {currentQuestion + 1} of {questions.length}</p>
          <div style={{ background: "#e8d5b7", height: "6px", borderRadius: "4px", marginBottom: "32px", overflow: "hidden" }}>
            <div style={{ background: "linear-gradient(90deg, #c47a3a, #e8a060)", width: `${progress}%`, height: "100%", borderRadius: "4px", transition: "width 0.4s ease" }} />
          </div>
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: "22px", fontWeight: 600, color: "#3d2b1a", lineHeight: 1.4, marginBottom: "28px" }}>
            {q.text}
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "28px" }}>
            {q.answers.map((answer, i) => (
              <button
                key={i}
                onClick={() => setSelectedAnswer(i)}
                style={{
                  background: selectedAnswer === i ? "#fef3e8" : "#fff8f0",
                  border: `2px solid ${selectedAnswer === i ? "#c47a3a" : "#e8d5b7"}`,
                  borderRadius: "12px",
                  padding: "16px 20px",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "15px",
                  fontWeight: selectedAnswer === i ? 500 : 400,
                  color: selectedAnswer === i ? "#3d2b1a" : "#5a3d28",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                {answer.text}
              </button>
            ))}
          </div>
          <button
            onClick={handleNext}
            disabled={selectedAnswer === null}
            style={{
              background: selectedAnswer !== null ? "#c47a3a" : "#d4b896",
              color: "white",
              border: "none",
              borderRadius: "12px",
              padding: "14px 32px",
              fontFamily: "'Inter', sans-serif",
              fontSize: "15px",
              fontWeight: 600,
              cursor: selectedAnswer !== null ? "pointer" : "not-allowed",
              width: "100%",
            }}
          >
            {currentQuestion + 1 === questions.length ? "See My Results →" : "Next →"}
          </button>
        </div>
      </main>
    );
  }

  // Results
  const results = calcResults(answers);
  const top = results[0];

  return (
    <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
      <div style={card}>
        <p style={meta}>☕ Your Results</p>
        <h2 style={{ fontFamily: "'Lora', serif", fontSize: "28px", fontWeight: 700, color: "#3d2b1a", marginBottom: "6px" }}>
          You&apos;re a {top.personality}
        </h2>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", color: "#c47a3a", fontWeight: 500, marginBottom: "8px" }}>
          ☕ {profiles[top.personality].coffee}
        </p>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", color: "#7a5c3e", lineHeight: 1.6, marginBottom: "32px" }}>
          {profiles[top.personality].description}
        </p>

        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "2px", color: "#a07850", marginBottom: "16px" }}>
          Your full breakdown
        </p>

        {results.map((r) => (
          <div key={r.personality} style={{ marginBottom: "18px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Inter', sans-serif", fontSize: "14px", fontWeight: 500, color: "#3d2b1a", marginBottom: "6px" }}>
              <span>{r.personality}</span>
              <span style={{ color: "#a07850" }}>{r.pct}% · {profiles[r.personality].coffee}</span>
            </div>
            <div style={{ background: "#e8d5b7", height: "8px", borderRadius: "4px", overflow: "hidden" }}>
              <div style={{ background: "linear-gradient(90deg, #c47a3a, #e8a060)", width: `${r.pct}%`, height: "100%", borderRadius: "4px" }} />
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#a07850", marginTop: "4px", fontStyle: "italic" }}>
              &ldquo;{profiles[r.personality].tagline}&rdquo;
            </p>
          </div>
        ))}

        <button
          onClick={startQuiz}
          style={{
            background: "transparent",
            color: "#c47a3a",
            border: "2px solid #c47a3a",
            borderRadius: "12px",
            padding: "14px 32px",
            fontFamily: "'Inter', sans-serif",
            fontSize: "15px",
            fontWeight: 600,
            cursor: "pointer",
            width: "100%",
            marginTop: "8px",
          }}
        >
          Retake Quiz
        </button>
      </div>
    </main>
  );
}
