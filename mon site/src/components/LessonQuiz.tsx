"use client";

import { useState } from "react";
import { CheckCircle, XCircle, HelpCircle, ArrowRight } from "lucide-react";

interface QuizProps {
  questions: { question: string; options: string[]; correctIndex: number }[];
}

export function LessonQuiz({ questions }: QuizProps) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = questions[currentQ];

  const handleSelect = (idx: number) => {
    if (showResult) return;
    setSelected(idx);
    setShowResult(true);
    if (idx === q.correctIndex) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(c => c + 1);
      setSelected(null);
      setShowResult(false);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="glass-card p-6 text-center">
        <div className="text-4xl mb-4">{percentage >= 70 ? "🎉" : "📚"}</div>
        <h3 className="font-[family-name:var(--font-family-heading)] text-xl font-bold mb-2">
          {percentage >= 70 ? "Bravo !" : "Continuez d'apprendre !"}
        </h3>
        <p className="text-text-secondary mb-4">
          Vous avez obtenu <span className="text-white font-bold">{score}/{questions.length}</span> ({percentage}%)
        </p>
        <div className="progress-bar h-3 max-w-xs mx-auto mb-4">
          <div className="progress-fill" style={{ width: `${percentage}%` }} />
        </div>
        <button
          onClick={() => { setCurrentQ(0); setSelected(null); setShowResult(false); setScore(0); setFinished(false); }}
          className="text-neon-blue text-sm hover:underline"
        >
          Refaire le quiz
        </button>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <HelpCircle size={18} className="text-neon-blue" />
        <h3 className="font-[family-name:var(--font-family-heading)] font-semibold">
          Quiz — Question {currentQ + 1}/{questions.length}
        </h3>
      </div>

      <p className="font-medium mb-4">{q.question}</p>

      <div className="space-y-2 mb-4">
        {q.options.map((opt, idx) => {
          let stateClass = "";
          if (showResult) {
            if (idx === q.correctIndex) stateClass = "correct";
            else if (idx === selected) stateClass = "incorrect";
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              className={`quiz-option w-full text-left flex items-center gap-3 ${stateClass}`}
            >
              <span className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-xs font-bold shrink-0">
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="flex-1 text-sm">{opt}</span>
              {showResult && idx === q.correctIndex && <CheckCircle size={16} className="text-green-400 shrink-0" />}
              {showResult && idx === selected && idx !== q.correctIndex && <XCircle size={16} className="text-red-400 shrink-0" />}
            </button>
          );
        })}
      </div>

      {showResult && (
        <div className="flex justify-end">
          <button onClick={handleNext} className="btn-primary text-sm py-2 px-5">
            {currentQ < questions.length - 1 ? "Question suivante" : "Voir le résultat"}
            <ArrowRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
