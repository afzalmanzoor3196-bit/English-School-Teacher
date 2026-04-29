import { motion } from "motion/react";
import { useState } from "react";
import { CheckCircle, XCircle, Eye } from "lucide-react";

type Exercise = {
  id: number;
  question: string;
  options: string[];
  correct: number;
};

type FillBlank = {
  id: number;
  sentence: string;
  blank: string;
  answer: string;
};

export function InteractiveExercises() {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [fillAnswers, setFillAnswers] = useState<Record<number, string>>({});
  const [showFillResults, setShowFillResults] = useState(false);

  const exercises: Exercise[] = [
    {
      id: 1,
      question: "She _____ to school every day.",
      options: ["go", "goes", "going", "gone"],
      correct: 1
    },
    {
      id: 2,
      question: "I have _____ finished my homework.",
      options: ["yet", "already", "still", "never"],
      correct: 1
    },
    {
      id: 3,
      question: "They _____ playing football when it started raining.",
      options: ["was", "were", "is", "are"],
      correct: 1
    },
    {
      id: 4,
      question: "This is the _____ book I've ever read.",
      options: ["good", "better", "best", "well"],
      correct: 2
    }
  ];

  const fillBlanks: FillBlank[] = [
    {
      id: 1,
      sentence: "The cat is _____ the table.",
      blank: "under",
      answer: "under"
    },
    {
      id: 2,
      sentence: "I _____ breakfast at 7 AM every morning.",
      blank: "eat",
      answer: "eat"
    },
    {
      id: 3,
      sentence: "She _____ a beautiful song yesterday.",
      blank: "sang",
      answer: "sang"
    }
  ];

  const handleSelectAnswer = (questionId: number, answerIndex: number) => {
    setSelectedAnswers(prev => ({ ...prev, [questionId]: answerIndex }));
  };

  const handleFillChange = (id: number, value: string) => {
    setFillAnswers(prev => ({ ...prev, [id]: value }));
  };

  const checkAnswers = () => {
    setShowResults(true);
  };

  const checkFillAnswers = () => {
    setShowFillResults(true);
  };

  const resetExercises = () => {
    setSelectedAnswers({});
    setShowResults(false);
  };

  const resetFillBlanks = () => {
    setFillAnswers({});
    setShowFillResults(false);
  };

  const score = Object.entries(selectedAnswers).filter(
    ([id, answer]) => exercises.find(ex => ex.id === Number(id))?.correct === answer
  ).length;

  const fillScore = Object.entries(fillAnswers).filter(
    ([id, answer]) => fillBlanks.find(fb => fb.id === Number(id))?.answer.toLowerCase() === answer.toLowerCase().trim()
  ).length;

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">Practice English Exercises</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Test your knowledge with interactive exercises designed for learners
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 border border-blue-100"
          >
            <h3 className="text-2xl text-gray-900 mb-6 flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">1</div>
              Multiple Choice Questions
            </h3>

            <div className="space-y-6">
              {exercises.map((exercise, idx) => (
                <div key={exercise.id} className="bg-white rounded-2xl p-6 shadow-sm">
                  <p className="text-gray-900 mb-4">
                    <span className="inline-block w-8 h-8 bg-gray-100 rounded-full text-center leading-8 mr-2">{idx + 1}</span>
                    {exercise.question}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {exercise.options.map((option, optionIdx) => {
                      const isSelected = selectedAnswers[exercise.id] === optionIdx;
                      const isCorrect = exercise.correct === optionIdx;
                      const showFeedback = showResults && isSelected;

                      return (
                        <button
                          key={optionIdx}
                          onClick={() => handleSelectAnswer(exercise.id, optionIdx)}
                          disabled={showResults}
                          className={`p-4 rounded-xl border-2 text-left transition-all ${
                            showResults
                              ? isCorrect
                                ? 'border-green-500 bg-green-50'
                                : isSelected
                                ? 'border-red-500 bg-red-50'
                                : 'border-gray-200 bg-gray-50'
                              : isSelected
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-gray-900">{option}</span>
                            {showResults && isCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                            {showFeedback && !isCorrect && <XCircle className="w-5 h-5 text-red-600" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              {!showResults ? (
                <button
                  onClick={checkAnswers}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Eye className="w-5 h-5" />
                  Check Answers
                </button>
              ) : (
                <>
                  <div className="flex-1 bg-white rounded-xl p-4 border-2 border-blue-200">
                    <div className="text-center">
                      <div className="text-3xl text-gray-900">{score}/{exercises.length}</div>
                      <div className="text-sm text-gray-600">Correct Answers</div>
                    </div>
                  </div>
                  <button
                    onClick={resetExercises}
                    className="px-8 py-4 bg-gray-200 text-gray-900 rounded-xl hover:bg-gray-300 transition-all"
                  >
                    Try Again
                  </button>
                </>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 border border-purple-100"
          >
            <h3 className="text-2xl text-gray-900 mb-6 flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white">2</div>
              Fill in the Blanks
            </h3>

            <div className="space-y-6">
              {fillBlanks.map((blank, idx) => {
                const userAnswer = fillAnswers[blank.id] || '';
                const isCorrect = userAnswer.toLowerCase().trim() === blank.answer.toLowerCase();

                return (
                  <div key={blank.id} className="bg-white rounded-2xl p-6 shadow-sm">
                    <p className="text-gray-900 mb-4">
                      <span className="inline-block w-8 h-8 bg-gray-100 rounded-full text-center leading-8 mr-2">{idx + 1}</span>
                      {blank.sentence.replace(blank.blank, '_____')}
                    </p>

                    <div className="relative">
                      <input
                        type="text"
                        value={userAnswer}
                        onChange={(e) => handleFillChange(blank.id, e.target.value)}
                        disabled={showFillResults}
                        placeholder="Type your answer here..."
                        className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${
                          showFillResults
                            ? isCorrect
                              ? 'border-green-500 bg-green-50'
                              : 'border-red-500 bg-red-50'
                            : 'border-gray-200 focus:border-purple-500 focus:outline-none'
                        }`}
                      />
                      {showFillResults && (
                        <div className="absolute right-4 top-1/2 -translate-y-1/2">
                          {isCorrect ? (
                            <CheckCircle className="w-6 h-6 text-green-600" />
                          ) : (
                            <XCircle className="w-6 h-6 text-red-600" />
                          )}
                        </div>
                      )}
                    </div>

                    {showFillResults && !isCorrect && (
                      <p className="mt-2 text-sm text-green-700">
                        Correct answer: <span className="font-semibold">{blank.answer}</span>
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              {!showFillResults ? (
                <button
                  onClick={checkFillAnswers}
                  className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Eye className="w-5 h-5" />
                  Check Answers
                </button>
              ) : (
                <>
                  <div className="flex-1 bg-white rounded-xl p-4 border-2 border-purple-200">
                    <div className="text-center">
                      <div className="text-3xl text-gray-900">{fillScore}/{fillBlanks.length}</div>
                      <div className="text-sm text-gray-600">Correct Answers</div>
                    </div>
                  </div>
                  <button
                    onClick={resetFillBlanks}
                    className="px-8 py-4 bg-gray-200 text-gray-900 rounded-xl hover:bg-gray-300 transition-all"
                  >
                    Try Again
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
