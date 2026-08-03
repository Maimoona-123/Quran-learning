import { useState } from 'react';
import { BookOpenText, ScrollText, Users, GraduationCap, Hand, Landmark, Check, X, RotateCcw, Trophy } from 'lucide-react';
import { QUIZZES } from '../data/quizData';
import { useQuranData } from '../context/QuranDataContext';
import SectionHeading from '../components/common/SectionHeading';

const ICONS = { BookOpenText, ScrollText, Users, GraduationCap, Hand, Landmark };

export default function QuizzesPage() {
  const [activeQuiz, setActiveQuiz] = useState(null);

  if (activeQuiz) {
    return <QuizRunner quiz={activeQuiz} onExit={() => setActiveQuiz(null)} />;
  }

  return (
    <section className="relative py-10 md:py-16">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Test Your Knowledge"
          arabicEyebrow="اختبر معلوماتك"
          title="Quizzes"
          subtitle="Quick multiple-choice quizzes across the Qur'an, Hadith, Prophets, and basic Fiqh."
          align="left"
        />
        <div className="grid sm:grid-cols-2 gap-5">
          {QUIZZES.map((quiz) => (
            <QuizCard key={quiz.id} quiz={quiz} onStart={() => setActiveQuiz(quiz)} />
          ))}
        </div>
      </div>
    </section>
  );
}

function QuizCard({ quiz, onStart }) {
  const { quizScores } = useQuranData();
  const Icon = ICONS[quiz.icon] || BookOpenText;
  const best = quizScores[quiz.id];

  return (
    <button
      onClick={onStart}
      className="text-left p-6 rounded-2xl bg-surface/70 border border-beige/70 hover:border-gold-deep/50 hover:shadow-lg hover:shadow-brown/5 transition-all"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="w-12 h-12 rounded-xl bg-onyx flex items-center justify-center">
          <Icon className="w-6 h-6 text-gold-soft" />
        </span>
        {best !== undefined && (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-gold-deep">
            <Trophy className="w-3.5 h-3.5" /> Best: {best}%
          </span>
        )}
      </div>
      <h3 className="font-display text-xl font-semibold text-brown-deep mb-1">{quiz.title}</h3>
      <p className="text-sm text-brown/60">{quiz.questions.length} questions</p>
    </button>
  );
}

function QuizRunner({ quiz, onExit }) {
  const { recordQuizScore } = useQuranData();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = quiz.questions[index];
  const isLast = index === quiz.questions.length - 1;

  function handleSelect(optionIdx) {
    if (selected !== null) return;
    setSelected(optionIdx);
    if (optionIdx === question.correct) setScore((s) => s + 1);
  }

  function handleNext() {
    if (isLast) {
      const pct = Math.round((score / quiz.questions.length) * 100);
      recordQuizScore(quiz.id, pct);
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  }

  if (finished) {
    const pct = Math.round((score / quiz.questions.length) * 100);
    return (
      <section className="py-16 px-4">
        <div className="max-w-md mx-auto text-center p-10 rounded-3xl bg-surface/70 border border-beige/70">
          <Trophy className="w-12 h-12 text-gold-deep mx-auto mb-4" />
          <h2 className="font-display text-2xl font-semibold text-brown-deep mb-2">Quiz complete!</h2>
          <p className="text-brown/70 mb-1">
            You scored {score} / {quiz.questions.length}
          </p>
          <p className="text-3xl font-display font-bold text-gold-deep mb-8">{pct}%</p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => {
                setIndex(0);
                setSelected(null);
                setScore(0);
                setFinished(false);
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-beige-dark/50 text-brown font-semibold hover:bg-cream-deep transition-colors"
            >
              <RotateCcw className="w-4 h-4" /> Retry
            </button>
            <button onClick={onExit} className="px-5 py-2.5 rounded-full bg-onyx text-cream font-semibold hover:bg-onyx-deep transition-colors">
              Back to quizzes
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 md:py-16 px-4">
      <div className="max-w-xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button onClick={onExit} className="text-sm font-semibold text-brown/60 hover:text-brown-deep transition-colors">
            &larr; Exit quiz
          </button>
          <span className="text-sm font-semibold text-brown/50">
            Question {index + 1} / {quiz.questions.length}
          </span>
        </div>

        <div className="h-2 rounded-full bg-cream-deep overflow-hidden mb-8">
          <div
            className="h-full bg-gradient-to-r from-gold-deep to-gold-soft transition-all duration-300"
            style={{ width: `${((index + 1) / quiz.questions.length) * 100}%` }}
          />
        </div>

        <h2 className="font-display text-xl md:text-2xl font-semibold text-brown-deep mb-6">{question.q}</h2>

        <div className="space-y-3 mb-8">
          {question.options.map((opt, i) => {
            const isCorrect = i === question.correct;
            const isSelected = i === selected;
            let style = 'border-beige-dark/50 hover:bg-cream-deep';
            if (selected !== null) {
              if (isCorrect) style = 'border-green-600 bg-green-50 dark:bg-green-950/20 text-green-800 dark:text-green-300';
              else if (isSelected) style = 'border-red-400 bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-300';
            }
            return (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                disabled={selected !== null}
                className={`w-full flex items-center justify-between text-left px-5 py-3.5 rounded-xl border font-medium transition-colors ${style}`}
              >
                {opt}
                {selected !== null && isCorrect && <Check className="w-4 h-4 shrink-0" />}
                {selected !== null && isSelected && !isCorrect && <X className="w-4 h-4 shrink-0" />}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <button
            onClick={handleNext}
            className="w-full py-3.5 rounded-full bg-onyx text-cream font-semibold hover:bg-onyx-deep transition-colors"
          >
            {isLast ? 'See results' : 'Next question'}
          </button>
        )}
      </div>
    </section>
  );
}
